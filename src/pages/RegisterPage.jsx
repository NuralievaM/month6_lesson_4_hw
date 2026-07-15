import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useRegister } from "../hooks/auth/useRegister"

const RegisterPage = () => {
    const navigate = useNavigate()

    const { mutate: register, isPending } = useRegister()

    const [formData, setFormData] = useState({
        login: "",
        email: "",
        password: "",
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        register(formData, {
            onSuccess: () => {
                navigate("/sign-in")
            },
        })
    }

    return (
        <div className="mx-auto mt-16 max-w-md rounded-xl bg-white p-8 shadow-lg">
            <h1 className="mb-6 text-center text-3xl font-bold">
                Регистрация
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Логин
                    </label>

                    <input
                        type="text"
                        name="login"
                        value={formData.login}
                        onChange={handleChange}
                        placeholder="Введите логин"
                        className="w-full rounded-lg border p-3 outline-none focus:border-black"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Введите email"
                        className="w-full rounded-lg border p-3 outline-none focus:border-black"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Пароль
                    </label>

                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Введите пароль"
                        className="w-full rounded-lg border p-3 outline-none focus:border-black"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full rounded-lg bg-black py-3 text-white transition hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                    {isPending
                        ? "Регистрация..."
                        : "Зарегистрироваться"}
                </button>

                <div className="text-center text-sm text-gray-500">
                    Уже есть аккаунт?{" "}
                    <Link
                        to="/sign-in"
                        className="font-medium text-black hover:underline"
                    >
                        Войти
                    </Link>
                </div>
            </form>
        </div>
    )
}

export default RegisterPage