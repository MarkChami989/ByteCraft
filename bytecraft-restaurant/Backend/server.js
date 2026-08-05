import express from 'express'
import cors from 'cors'
import mysql from 'mysql2/promise'

const PORT = 5001
const DB_CONFIG = {
  host: 'localhost',
  user: 'root',
  password: '',
}
const DB_NAME = 'BC'

const app = express()
app.use(cors())
app.use(express.json())

let pool

async function initDb() {
  const connection = await mysql.createConnection(DB_CONFIG)
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``)
  await connection.end()

  pool = mysql.createPool({ ...DB_CONFIG, database: DB_NAME })

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      username VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      email VARCHAR(150) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      diet VARCHAR(50) NOT NULL DEFAULT 'Unspecified',
      vip BOOLEAN NOT NULL DEFAULT FALSE
    )
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS admins (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    )
  `)

  const [existingAdmin] = await pool.query('SELECT id FROM admins WHERE username = ?', ['admin'])
  if (existingAdmin.length === 0) {
    await pool.query('INSERT INTO admins (username, password) VALUES (?, ?)', ['admin', 'admin123'])
  }

  // Orders placed via Order Online / Pay by Visa. No hard FK to `users` -
  // checkout allows a 'guest' user with no row there.
  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL,
      diet VARCHAR(50) NOT NULL DEFAULT 'Unspecified',
      order_type VARCHAR(50) NOT NULL DEFAULT 'Dine In',
      kcal INT NOT NULL DEFAULT 0,
      status VARCHAR(30) NOT NULL DEFAULT 'Preparing',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // One order has many line items (one-to-many).
  await pool.query(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT NOT NULL,
      ingredient VARCHAR(100) NOT NULL,
      grams INT,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    )
  `)

  // Saved cards: one user has many cards (one-to-many). Only the last 4
  // digits are stored - never the full card number or the CVV.
  await pool.query(`
    CREATE TABLE IF NOT EXISTS cards (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL,
      owner_name VARCHAR(100) NOT NULL,
      card_last4 VARCHAR(4) NOT NULL,
      exp_month VARCHAR(20) NOT NULL,
      exp_year VARCHAR(10) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
    )
  `)

  const [existingOrders] = await pool.query('SELECT id FROM orders LIMIT 1')
  if (existingOrders.length === 0) {
    for (const order of SEED_ORDERS) {
      await pool.query(
        'INSERT INTO orders (id, username, diet, order_type, kcal, status) VALUES (?, ?, ?, ?, ?, ?)',
        [order.id, order.user, order.diet, order.orderType ?? 'Dine In', order.kcal, order.status],
      )
      for (const item of order.items) {
        await pool.query('INSERT INTO order_items (order_id, ingredient, grams) VALUES (?, ?, ?)', [
          order.id,
          item.ingredient,
          item.grams,
        ])
      }
    }
  }

  // Library lab tables (Members/Books) - same `BC` database, one server.
  await pool.query(`
    CREATE TABLE IF NOT EXISTS Members (
      MemberID INT AUTO_INCREMENT PRIMARY KEY,
      FullName VARCHAR(100) NOT NULL,
      Phone VARCHAR(20) NOT NULL,
      MembershipDate DATE NOT NULL
    )
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Books (
      BookID INT AUTO_INCREMENT PRIMARY KEY,
      Title VARCHAR(150) NOT NULL,
      Author VARCHAR(100) NOT NULL,
      BorrowDate DATE NOT NULL,
      MemberID INT,
      FOREIGN KEY (MemberID) REFERENCES Members(MemberID) ON DELETE SET NULL
    )
  `)
}

const SEED_ORDERS = [
  { id: 101, user: 'sara_k', diet: 'Keto', items: [{ ingredient: 'Chicken', grams: 220 }, { ingredient: 'Rice', grams: 50 }], kcal: 620, status: 'Preparing' },
  { id: 102, user: 'omar_j', diet: 'High Protein', items: [{ ingredient: 'Chicken', grams: 300 }, { ingredient: 'Rice', grams: 150 }], kcal: 980, status: 'Preparing' },
  { id: 103, user: 'lina_m', diet: 'Vegan', items: [{ ingredient: 'Avocado', grams: 100 }, { ingredient: 'Rice', grams: 200 }], kcal: 540, status: 'Out for Delivery' },
  { id: 104, user: 'jad_h', diet: 'Keto', items: [{ ingredient: 'Chicken', grams: 400 }, { ingredient: 'Avocado', grams: 120 }], kcal: 1620, status: 'Preparing' },
  { id: 105, user: 'nour_s', diet: 'Keto', items: [{ ingredient: 'Chicken', grams: 250 }, { ingredient: 'Avocado', grams: 80 }], kcal: 710, status: 'Delivered' },
  { id: 106, user: 'khalil_r', diet: 'High Protein', items: [{ ingredient: 'Chicken', grams: 350 }, { ingredient: 'Rice', grams: 180 }], kcal: 1050, status: 'Preparing' },
  { id: 107, user: 'maya_t', diet: 'Keto', items: [{ ingredient: 'Chicken', grams: 230 }, { ingredient: 'Avocado', grams: 90 }], kcal: 640, status: 'Preparing' },
  { id: 108, user: 'ali_z', diet: 'High Protein', items: [{ ingredient: 'Chicken', grams: 320 }, { ingredient: 'Rice', grams: 160 }], kcal: 990, status: 'Out for Delivery' },
  { id: 109, user: 'dana_f', diet: 'Keto', items: [{ ingredient: 'Chicken', grams: 260 }, { ingredient: 'Rice', grams: 40 }], kcal: 700, status: 'Preparing' },
  { id: 110, user: 'rami_k', diet: 'Keto', items: [{ ingredient: 'Chicken', grams: 240 }, { ingredient: 'Avocado', grams: 70 }], kcal: 660, status: 'Preparing' },
]

const ORDER_STATUSES = ['Preparing', 'Out for Delivery', 'Delivered']

// ================= ByteCraft (BC database) =================

app.post('/api/signup', async (req, res) => {
  const { firstName, lastName, username, password, email, phone } = req.body

  if (!firstName || !lastName || !username || !password || !email || !phone) {
    return res.status(400).json({ error: 'All fields are required' })
  }

  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE username = ?', [username])
    if (existing.length > 0) {
      return res.status(409).json({ error: 'That username is already taken' })
    }

    await pool.query(
      'INSERT INTO users (first_name, last_name, username, password, email, phone) VALUES (?, ?, ?, ?, ?, ?)',
      [firstName, lastName, username, password, email, phone],
    )
    res.status(201).json({ message: 'Account created' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' })
  }

  try {
    const [admins] = await pool.query(
      'SELECT username FROM admins WHERE username = ? AND password = ?',
      [username, password],
    )
    if (admins.length > 0) {
      return res.json({ role: 'admin', username: admins[0].username })
    }

    const [users] = await pool.query(
      'SELECT username, diet, vip FROM users WHERE username = ? AND password = ?',
      [username, password],
    )
    if (users.length > 0) {
      const user = users[0]
      return res.json({ role: 'user', username: user.username, diet: user.diet, vip: !!user.vip })
    }

    res.status(401).json({ error: 'Invalid username or password' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/users', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, first_name AS firstName, last_name AS lastName, username, email, phone, diet, vip FROM users',
    )
    res.json(rows.map((row) => ({ ...row, vip: !!row.vip })))
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.put('/api/diet', async (req, res) => {
  const { username, diet } = req.body

  if (!username || !diet) {
    return res.status(400).json({ error: 'username and diet are required' })
  }

  try {
    const [result] = await pool.query('UPDATE users SET diet = ? WHERE username = ?', [diet, username])
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json({ message: 'Diet updated', username, diet })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.delete('/api/diet/:username', async (req, res) => {
  try {
    const [result] = await pool.query(
      "UPDATE users SET diet = 'Unspecified' WHERE username = ?",
      [req.params.username],
    )
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json({ message: 'Diet cleared', username: req.params.username })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

// ---------- Orders (Order Online / Pay by Visa -> admin's Live Order queue) ----------

app.get('/api/orders', async (req, res) => {
  try {
    const [orders] = await pool.query('SELECT * FROM orders ORDER BY id')
    const [items] = await pool.query('SELECT * FROM order_items')

    const itemsByOrder = new Map()
    for (const item of items) {
      const list = itemsByOrder.get(item.order_id) ?? []
      list.push({ ingredient: item.ingredient, grams: item.grams })
      itemsByOrder.set(item.order_id, list)
    }

    res.json(
      orders.map((order) => ({
        id: order.id,
        user: order.username,
        diet: order.diet,
        orderType: order.order_type,
        kcal: order.kcal,
        status: order.status,
        items: itemsByOrder.get(order.id) ?? [],
      })),
    )
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/api/orders', async (req, res) => {
  const { username, diet, orderType, kcal, items } = req.body

  if (!username || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'username and at least one item are required' })
  }

  const connection = await pool.getConnection()
  try {
    await connection.beginTransaction()

    const [result] = await connection.query(
      'INSERT INTO orders (username, diet, order_type, kcal, status) VALUES (?, ?, ?, ?, ?)',
      [username, diet ?? 'Unspecified', orderType ?? 'Dine In', kcal ?? 0, 'Preparing'],
    )
    const orderId = result.insertId

    for (const item of items) {
      await connection.query('INSERT INTO order_items (order_id, ingredient, grams) VALUES (?, ?, ?)', [
        orderId,
        item.ingredient,
        item.grams ?? null,
      ])
    }

    await connection.commit()
    res.status(201).json({
      id: orderId,
      user: username,
      diet: diet ?? 'Unspecified',
      orderType: orderType ?? 'Dine In',
      kcal: kcal ?? 0,
      status: 'Preparing',
      items,
    })
  } catch (err) {
    await connection.rollback()
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  } finally {
    connection.release()
  }
})

app.put('/api/orders/:id/status', async (req, res) => {
  const { status } = req.body

  if (!ORDER_STATUSES.includes(status)) {
    return res.status(400).json({ error: `status must be one of ${ORDER_STATUSES.join(', ')}` })
  }

  try {
    const [result] = await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id])
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Order not found' })
    }
    res.json({ id: Number(req.params.id), status })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

// ---------- Cards (Pay by Visa -> saved card, belongs to a user) ----------

app.post('/api/cards', async (req, res) => {
  const { username, owner, cardNumber, expMonth, expYear } = req.body

  if (!username || !owner || !cardNumber || !expMonth || !expYear) {
    return res.status(400).json({ error: 'username, owner, cardNumber, expMonth, and expYear are required' })
  }

  const last4 = cardNumber.replace(/\D/g, '').slice(-4)
  if (last4.length !== 4) {
    return res.status(400).json({ error: 'cardNumber must contain at least 4 digits' })
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO cards (username, owner_name, card_last4, exp_month, exp_year) VALUES (?, ?, ?, ?, ?)',
      [username, owner, last4, expMonth, expYear],
    )
    res.status(201).json({ id: result.insertId, username, owner, last4, expMonth, expYear })
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2' || err.code === 'ER_NO_REFERENCED_ROW') {
      return res.status(400).json({ error: 'That user does not exist' })
    }
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

// ================= Library lab (Members/Books, still in `BC`) =================

app.get('/members', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Members ORDER BY MemberID')
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/members/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Members WHERE MemberID = ?', [req.params.id])
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Member not found' })
    }
    res.json(rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/members', async (req, res) => {
  const { FullName, Phone, MembershipDate } = req.body

  if (!FullName || !Phone || !MembershipDate) {
    return res.status(400).json({ error: 'FullName, Phone, and MembershipDate are required' })
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO Members (FullName, Phone, MembershipDate) VALUES (?, ?, ?)',
      [FullName, Phone, MembershipDate],
    )
    res.status(201).json({ MemberID: result.insertId, FullName, Phone, MembershipDate })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.put('/members/:id', async (req, res) => {
  const { FullName, Phone, MembershipDate } = req.body

  if (!FullName || !Phone || !MembershipDate) {
    return res.status(400).json({ error: 'FullName, Phone, and MembershipDate are required' })
  }

  try {
    const [result] = await pool.query(
      'UPDATE Members SET FullName = ?, Phone = ?, MembershipDate = ? WHERE MemberID = ?',
      [FullName, Phone, MembershipDate, req.params.id],
    )
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Member not found' })
    }
    res.json({ MemberID: Number(req.params.id), FullName, Phone, MembershipDate })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.delete('/members/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM Members WHERE MemberID = ?', [req.params.id])
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Member not found' })
    }
    res.json({ message: 'Member deleted' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/books', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        Books.BookID,
        Books.Title,
        Books.Author,
        Books.BorrowDate,
        Books.MemberID,
        Members.FullName
      FROM Books
      INNER JOIN Members ON Books.MemberID = Members.MemberID
      ORDER BY Books.BookID
    `)
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/books/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `
      SELECT
        Books.BookID,
        Books.Title,
        Books.Author,
        Books.BorrowDate,
        Books.MemberID,
        Members.FullName
      FROM Books
      INNER JOIN Members ON Books.MemberID = Members.MemberID
      WHERE Books.BookID = ?
      `,
      [req.params.id],
    )
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' })
    }
    res.json(rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/books', async (req, res) => {
  const { Title, Author, BorrowDate, MemberID } = req.body

  if (!Title || !Author || !BorrowDate || !MemberID) {
    return res.status(400).json({ error: 'Title, Author, BorrowDate, and MemberID are required' })
  }

  try {
    const [member] = await pool.query('SELECT MemberID FROM Members WHERE MemberID = ?', [MemberID])
    if (member.length === 0) {
      return res.status(400).json({ error: 'MemberID does not exist' })
    }

    const [result] = await pool.query(
      'INSERT INTO Books (Title, Author, BorrowDate, MemberID) VALUES (?, ?, ?, ?)',
      [Title, Author, BorrowDate, MemberID],
    )
    res.status(201).json({ BookID: result.insertId, Title, Author, BorrowDate, MemberID })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.put('/books/:id', async (req, res) => {
  const { Title, Author, BorrowDate, MemberID } = req.body

  if (!Title || !Author || !BorrowDate || !MemberID) {
    return res.status(400).json({ error: 'Title, Author, BorrowDate, and MemberID are required' })
  }

  try {
    const [member] = await pool.query('SELECT MemberID FROM Members WHERE MemberID = ?', [MemberID])
    if (member.length === 0) {
      return res.status(400).json({ error: 'MemberID does not exist' })
    }

    const [result] = await pool.query(
      'UPDATE Books SET Title = ?, Author = ?, BorrowDate = ?, MemberID = ? WHERE BookID = ?',
      [Title, Author, BorrowDate, MemberID, req.params.id],
    )
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Book not found' })
    }
    res.json({ BookID: Number(req.params.id), Title, Author, BorrowDate, MemberID })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

app.delete('/books/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM Books WHERE BookID = ?', [req.params.id])
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Book not found' })
    }
    res.json({ message: 'Book deleted' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

initDb()
  .then(() => {
    app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`))
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err.message)
    process.exit(1)
  })
