import { Link, useLocation } from "react-router-dom"
import { useAuthStore } from "../store/useAuthStore"
import { useLogout } from "../hooks/auth/useLogout"

const Header = () => {
    const location = useLocation()
    const { mutate } = useLogout()
    const isAuth = useAuthStore(
        (state) => state.isAuth
    )

    const links = [
        { path: "/", label: "Главная" },
        { path: "/orders", label: "Заказы" },
        { path: "/favorites", label: "Избранные" },
        { path: "/cart", label: "Корзина" },
    ]

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="mx-auto max-w-7xl px-6 py-5">
                <div className="flex justify-center">
                    <Link
                        to="/"
                        className="text-3xl font-bold tracking-wider text-gray-900"
                    >
                        LOGO
                    </Link>
                </div>

                <nav className="mt-5 flex gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`pb-1 text-sm font-medium transition-colors
                ${location.pathname === link.path
                                    ? "text-black"
                                    : "text-gray-500 hover:text-black"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {isAuth ? (
                        <button
                            onClick={() => mutate()}
                            className="cursor-pointer pb-1 text-sm font-medium text-gray-500 hover:text-black"
                        >
                            Выйти
                        </button>
                    ) : (
                        <Link
                            to="/sign-in"
                            className={`pb-1 text-sm font-medium transition-colors
                ${location.pathname === "/sign-in"
                                    ? "text-black"
                                    : "text-gray-500 hover:text-black"
                                }`}
                        >
                            Войти
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    )
}

export default Header