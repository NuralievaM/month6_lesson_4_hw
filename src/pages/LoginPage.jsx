import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useLogin } from "../hooks/auth/useLogin"

const LoginPage = () => {
    const navigate = useNavigate()

    const { mutate: login, isPending } = useLogin()

    const [formData, setFormData] = useState({
        loginOrEmail: "",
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

        login(formData, {
            onSuccess: () => {
                navigate("/")
            },
        })
    }

    return (
        <div className="mx-auto mt-16 max-w-md rounded-xl bg-white p-8 shadow-lg">
            <h1 className="mb-6 text-center text-3xl font-bold">
                Вход
            </h1>

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >
                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Логин или Email
                    </label>

                    <input
                        type="text"
                        name="loginOrEmail"
                        value={formData.loginOrEmail}
                        onChange={handleChange}
                        placeholder="Введите логин или email"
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
                    className="w-full cursor-pointer rounded-lg bg-black py-3 text-white transition hover:opacity-90 disabled:opacity-50"
                >
                    {isPending ? "Вход..." : "Войти"}
                </button>

                <div className="text-center text-sm text-gray-500">
                    Нет аккаунта?{" "}
                    <Link
                        to="/sign-up"
                        className="font-medium text-black hover:underline"
                    >
                        Зарегистрироваться
                    </Link>
                </div>
            </form>
        </div>
    )
}

export default LoginPage