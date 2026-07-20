import { Outlet } from "react-router-dom"
import Header from "./Header"
import Footer from "./Footer"
import { useEffect } from "react"
import { useProfile } from "../hooks/auth/useProfile"
import { useAuthStore } from "../store/useAuthStore"

const Layout = () => {
    const { data, error } = useProfile()

    const setAuth = useAuthStore(
        (state) => state.setAuth
    )

    const setUser = useAuthStore(
        (state) => state.setUser
    )
    const clear = useAuthStore(
        (state) => state.clear
    )

    useEffect(() => {
        if (data) {
            setAuth(true)
            setUser(data.data)
        } else if (error) {
            clear()
        }
    }, [data,error, setAuth, setUser, clear])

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