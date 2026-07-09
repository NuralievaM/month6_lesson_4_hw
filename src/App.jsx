import { Routes, Route, Navigate } from "react-router-dom"
import Home from "./pages/Home"
import OrdersPage from "./pages/OrdersPage"
import Layout from "./components/Layout"

function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/orders" element={<OrdersPage />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
