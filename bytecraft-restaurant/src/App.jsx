import { useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import NavbarAdmin from './components/NavbarAdmin.jsx'
import Login from './pages/Login.jsx'
import SignUp from './pages/SignUp.jsx'
import User from './pages/User.jsx'
import Diet from './pages/Diet.jsx'
import OrderOnline from './pages/OrderOnline.jsx'
import Payment from './pages/Payment.jsx'
import Admin from './pages/Admin.jsx'
import Menu from './pages/Menu.jsx'
import LiveOrder from './pages/LiveOrder.jsx'
import Profiling from './pages/Profiling.jsx'
import './App.css'

const initialIngredients = [
  { name: 'Chicken', costPerGram: 0.02, minGrams: 100, maxGrams: 400, available: true },
  { name: 'Rice', costPerGram: 0.005, minGrams: 50, maxGrams: 300, available: true },
  { name: 'Avocado', costPerGram: 0.03, minGrams: 20, maxGrams: 150, available: true },
]

const initialOrders = [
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

const initialUsers = [
  { username: 'sara_k', diet: 'Keto', vip: false },
  { username: 'omar_j', diet: 'High Protein', vip: true },
  { username: 'lina_m', diet: 'Vegan', vip: false },
  { username: 'jad_h', diet: 'Keto', vip: false },
  { username: 'nour_s', diet: 'Keto', vip: false },
  { username: 'khalil_r', diet: 'High Protein', vip: false },
  { username: 'maya_t', diet: 'Keto', vip: true },
  { username: 'ali_z', diet: 'High Protein', vip: false },
  { username: 'dana_f', diet: 'Keto', vip: false },
  { username: 'rami_k', diet: 'Keto', vip: false },
]

function App() {
  const location = useLocation()
  const [ingredients, setIngredients] = useState(initialIngredients)
  const [orders, setOrders] = useState(initialOrders)
  const [users, setUsers] = useState(initialUsers)
  const [currentUser, setCurrentUser] = useState(null)
  const showAdminNav = ['/admin', '/menu', '/live-order', '/profiling'].includes(
    location.pathname,
  )
  const showUserNav = ['/user', '/diet', '/order-online', '/payment'].includes(
    location.pathname,
  )

  return (
    <>
      {showUserNav && <Navbar />}
      {showAdminNav && <NavbarAdmin />}
      <Routes>
        <Route path="/" element={<Login users={users} setCurrentUser={setCurrentUser} />} />
        <Route path="/login" element={<Login users={users} setCurrentUser={setCurrentUser} />} />
        <Route path="/signup" element={<SignUp users={users} setUsers={setUsers} />} />
        <Route path="/user" element={<User />} />
        <Route
          path="/diet"
          element={<Diet users={users} setUsers={setUsers} currentUser={currentUser} />}
        />
        <Route path="/order-online" element={<OrderOnline />} />
        <Route
          path="/payment"
          element={<Payment users={users} currentUser={currentUser} setOrders={setOrders} />}
        />
        <Route path="/admin" element={<Admin ingredients={ingredients} orders={orders} />} />
        <Route
          path="/menu"
          element={<Menu ingredients={ingredients} setIngredients={setIngredients} />}
        />
        <Route
          path="/live-order"
          element={<LiveOrder orders={orders} setOrders={setOrders} />}
        />
        <Route
          path="/profiling"
          element={<Profiling orders={orders} users={users} setUsers={setUsers} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
