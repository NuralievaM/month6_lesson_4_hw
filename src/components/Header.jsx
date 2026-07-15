import { Link, useLocation } from "react-router-dom"

const Header = () => {
    const location = useLocation()

    const links = [
        { path: "/", label: "Главная" },
        { path: "/orders", label: "Заказы" },
        { path: "/favorites", label: "Избранные" },
        { path: "/cart", label: "Корзина" },
        { path: "/sign-in", label: "Войти" },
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
                </nav>
            </div>
        </header>
    )
}

export default Header