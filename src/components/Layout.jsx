import { Outlet } from "react-router-dom"
import Header from "./Header"
import Footer from "./Footer"

const Layout = () => {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <main className="mx-auto w-full  max-w-7xl flex-1 px-6 py-8">
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}

export default Layout