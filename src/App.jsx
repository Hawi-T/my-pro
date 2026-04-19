import React from 'react'
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import NavBar from './components/Common/NavBar'
import Footer from './components/Common/Footer'
import RequireRole from './components/auth/RequireRole'

// Pages
import Home from './pages/home'
import AboutPage from './pages/AboutPage'
import ProductsPage from './pages/ProductsPage'
import CartPage from './pages/CartPage'
import AddProduct from './pages/AddProduct'
import ProductPreview from './pages/ProductPreview'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage' 
import DetailsPage from './pages/detailsPage'
import SettingPage from './pages/SettingPage'
import AdminProducts from './pages/AdminProducts'
import AdminUsers from './pages/AdminUsers'
import RevenueDashboard from './pages/RevenueDashboard'
import MyProducts from './pages/MyProducts'

const AppContent = () => {
  const location = useLocation()
  const hideLayout = location.pathname === '/revenue-dashboard' || location.pathname === '/my-products'

  return (
    <>
      {!hideLayout && <NavBar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/my-products" element={<MyProducts />} />
        <Route
          path="/admin/products"
          element={
            <RequireRole roles={["admin"]}>
              <AdminProducts />
            </RequireRole>
          }
        />
        <Route
          path="/admin/users"
          element={
            <RequireRole roles={["admin"]}>
              <AdminUsers />
            </RequireRole>
          }
        />
        <Route
          path="/admin/addproduct"
          element={
            <RequireRole roles={["admin"]}>
              <AddProduct />
            </RequireRole>
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/product/:id" element={<DetailsPage />} />
        <Route path="/settings" element={<SettingPage />} />
        <Route path="/revenue-dashboard" element={<RevenueDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/add-product" element={<AddProduct />} />
        <Route path="/admin/product-preview" element={<ProductPreview />} />
      </Routes>
      {!hideLayout && <Footer />}
    </>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
