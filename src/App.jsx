import { Routes, Route, Navigate } from "react-router-dom"
import Home from "./pages/Home"
import OrdersPage from "./pages/OrdersPage"
import Layout from "./components/Layout"
import SingleProductPage from "./pages/SingleProductPage"
import FavoritesPage from "./pages/FavoritesPage"
import CartPage from "./pages/CartPage"
import AuthPage from "./pages/AuthPage"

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
          <Route path="/auth" element={<AuthPage />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
