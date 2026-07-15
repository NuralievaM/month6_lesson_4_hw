import { useNavigate } from "react-router-dom"

const UnauthorizedModal=({ isOpen, onClose }) =>{
    const navigate=useNavigate()
    if (!isOpen) return null
    
    
    return (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center">
    <div className="z-[10000] w-80 rounded-xl bg-white p-6 shadow-2xl">
                <h2 className="text-xl font-bold mb-3">
                    Требуется авторизация
                </h2>

                <p className="mb-5 text-gray-600">
                    Для доступа к этой странице необходимо войти в аккаунт
                </p>

                <div className="flex gap-2 justify-end">
                    <button
                        className="cursor-pointer px-4 py-2 border rounded-lg"
                        onClick={onClose}
                    >
                        Закрыть
                    </button>

                    <button
                        className=" cursor-pointer px-4 py-2 bg-black text-white rounded-lg"
                        onClick={() =>{
                                window.open("/sign-in", "_blank")
                                navigate("/")
                        }}
                    >
                        Войти
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UnauthorizedModal