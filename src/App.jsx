import { Routes, Route, Navigate } from "react-router-dom"
import Home from "./pages/Home"
import OrdersPage from "./pages/OrdersPage"
import Layout from "./components/Layout"
import SingleProductPage from "./pages/SingleProductPage"
import FavoritesPage from "./pages/FavoritesPage"
import CartPage from "./pages/CartPage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"

function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<SingleProductPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/favorites" element={<FavoritesPage/>} />
          <Route path="/cart" element={<CartPage />} />
        </Route>
        <Route path="/sign-in" element={<LoginPage />} />
        <Route path="/sign-up" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
