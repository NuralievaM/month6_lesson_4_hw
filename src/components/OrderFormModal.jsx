import { useState } from "react"

const OrderFormModal = ({isOpen, onClose, onSubmit, isPending,}) => {
    const [deliveryAddress, setDeliveryAddress] =useState("")
    const [comment, setComment] = useState("")

    if (!isOpen) return null

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!deliveryAddress.trim())  return

        onSubmit({deliveryAddress,comment})
    }

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-md rounded-xl bg-white p-6">
                <h2 className="mb-4 text-2xl font-bold">
                    Оформление заказа
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >
                    <div>
                        <label className="mb-1 block">
                            Адрес доставки
                        </label>

                        <input
                            type="text"
                            value={deliveryAddress}
                            onChange={(e) =>setDeliveryAddress(e.target.value)}
                            className="w-full rounded-lg border p-2"
                            placeholder="город, улица, дом"
                        />

                        {!deliveryAddress.trim() && (
                            <p className="mt-1 text-sm text-red-500">
                                Адрес обязателен
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block">
                            Комментарий
                        </label>

                        <textarea
                            value={comment}
                            onChange={(e) =>setComment(e.target.value)}
                            className="w-full rounded-lg border p-2"
                            placeholder="Позвонить за час"
                        />
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 rounded-lg bg-gray-200 py-2"
                        >
                            Отмена
                        </button>

                        <button
                            type="submit"
                            disabled={!deliveryAddress.trim()}
                            className="flex-1 rounded-lg bg-black py-2 text-white disabled:opacity-50"
                        >
                            {isPending
                                ? "Отправка..."
                                : "Подтвердить"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default OrderFormModal