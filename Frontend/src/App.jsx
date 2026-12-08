import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'

import { getCartItems } from './services/api'

import Header from './components/Header'
import MobileNav from './components/MobileNav'
import Home from './pages/Home'
import Login from './pages/LoginPage'
import Register from './pages/RegisterPage'
import Menu from './pages/MenuPage'
import Cart from './pages/CartPage'
import Checkout from './pages/CheckoutPage'
import './App.css'
import Account from './pages/AccountPage'
import OrderHistory from './pages/OrderHistoryPage'


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('accessToken')
  )
  const [cartCount, setCartCount] = useState(0)

  const refreshCartCount = useCallback(() => {
    if (!localStorage.getItem('accessToken')) {
      setCartCount(0)
      return
    }

    getCartItems().then(data => {
      if (Array.isArray(data)) {
        const totalQuantity = data.reduce(
          (total, item) => total + item.quantity,
          0
        )

        setCartCount(totalQuantity)
      } else {
        setCartCount(0)
      }
    })
  }, [])

  useEffect(() => {
    if (
      !localStorage.getItem('accessToken') &&
      !localStorage.getItem('refreshToken')
    ) {
      return
    }

    getCartItems().then(data => {
      if (Array.isArray(data)) {
        const totalQuantity = data.reduce(
          (total, item) => total + item.quantity,
          0
        )

        setCartCount(totalQuantity)
      }
    })
  }, [])

  const handleLogin = () => {
    setIsLoggedIn(true)
    refreshCartCount()
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCartCount(0)
  }

  return (
    <BrowserRouter>
      <Header
        cartCount={cartCount}
        isLoggedIn={isLoggedIn}
      />

      <MobileNav cartCount={cartCount} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account" element={<Account onLogout={handleLogout} />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route
          path="/menu"
          element={<Menu onCartUpdated={refreshCartCount} />}
        />
        <Route
          path="/cart"
          element={<Cart onCartUpdated={refreshCartCount} />}
        />
        <Route
          path="/checkout"
          element={<Checkout onCartUpdated={refreshCartCount} />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
