import { useEffect, useState } from 'react'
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
import LibraryNavbar from './library/components/LibraryNavbar.jsx'
import LibraryHome from './library/pages/Home.jsx'
import LibraryMembers from './library/pages/Members.jsx'
import LibraryBooks from './library/pages/Books.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

const initialIngredients = [
  { name: 'Chicken', costPerGram: 0.02, minGrams: 100, maxGrams: 400, available: true },
  { name: 'Rice', costPerGram: 0.005, minGrams: 50, maxGrams: 300, available: true },
  { name: 'Avocado', costPerGram: 0.03, minGrams: 20, maxGrams: 150, available: true },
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
  const [orders, setOrders] = useState([])
  const [users, setUsers] = useState(initialUsers)
  const [currentUser, setCurrentUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    fetch('http://localhost:5001/api/orders')
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch(() => {})
  }, [])
  const showAdminNav = ['/admin', '/menu', '/live-order', '/profiling'].includes(
    location.pathname,
  )
  const showUserNav = ['/user', '/diet', '/order-online', '/payment'].includes(
    location.pathname,
  )
  const showLibraryNav = location.pathname.startsWith('/library')

  return (
    <>
      {showUserNav && <Navbar />}
      {showAdminNav && <NavbarAdmin />}
      {showLibraryNav && <LibraryNavbar />}
      <Routes>
        <Route
          path="/"
          element={
            <Login setCurrentUser={setCurrentUser} setIsAdmin={setIsAdmin} setUsers={setUsers} />
          }
        />
        <Route
          path="/login"
          element={
            <Login setCurrentUser={setCurrentUser} setIsAdmin={setIsAdmin} setUsers={setUsers} />
          }
        />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/user" element={currentUser ? <User /> : <Navigate to="/login" replace />} />
        <Route
          path="/diet"
          element={
            currentUser ? (
              <Diet users={users} setUsers={setUsers} currentUser={currentUser} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/order-online"
          element={currentUser ? <OrderOnline /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/payment"
          element={
            currentUser ? (
              <Payment users={users} currentUser={currentUser} setOrders={setOrders} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/admin"
          element={
            isAdmin ? (
              <Admin ingredients={ingredients} orders={orders} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/menu"
          element={
            isAdmin ? (
              <Menu ingredients={ingredients} setIngredients={setIngredients} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/live-order"
          element={
            isAdmin ? (
              <LiveOrder orders={orders} setOrders={setOrders} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/profiling"
          element={
            isAdmin ? (
              <Profiling orders={orders} users={users} setUsers={setUsers} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="/library" element={<LibraryHome />} />
        <Route path="/library/members" element={<LibraryMembers />} />
        <Route path="/library/books" element={<LibraryBooks />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
