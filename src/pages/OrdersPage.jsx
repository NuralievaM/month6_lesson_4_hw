import Heading from "../components/Heading"
import { useAuthStore } from "../store/useAuthStore"
import UnauthorizedModal from "../components/UnauthorizedModal"
import { useNavigate } from "react-router-dom"
import { useOrders } from "../hooks/orders/useOrders"

const OrdersPage = () => {
    const navigate = useNavigate()

    const { data: orders, isLoading, error } = useOrders()

    const isAuth = useAuthStore(
        (state) => state.isAuth
    )

    if (!isAuth) {
        return (
            <UnauthorizedModal
                isOpen
                onClose={() => navigate("/")}
            />
        )
    }
    if (error?.response?.status === 401) {
        return (
            <UnauthorizedModal
                isOpen
                onClose={() => navigate("/")}
            />
        )
    }

    if (isLoading && !error) {
        return <p className="text-gray-500">Загрузка...</p>
    }

    return (
        <>
            <Heading title="Заказы" />
            {orders.length === 0 ? (
                <p className="text-gray-500">Список заказов пуст</p>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div
                            key={order._id}
                            className="rounded-xl border p-6 shadow-sm"
                        >
                            <h2 className="text-xl font-bold">
                                Заказ #{order._id}
                            </h2>

                            <p>Статус: {order.status}</p>

                            <p>
                                Дата:
                                {" "}
                                {new Date(
                                    order.createdAt
                                ).toLocaleDateString()}
                            </p>

                            <p>
                                Адрес:
                                {" "}
                                {order.deliveryAddress}
                            </p>

                            <p>
                                Комментарий:
                                {" "}
                                {order.comment || "-"}
                            </p>

                            <p className="font-bold">
                                Итого:
                                {" "}
                                {order.totalPrice}
                                {" "}
                                сом
                            </p>

                            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                                {order.items.map((item, index) => (
                                    <div
                                        key={index}
                                        className="rounded-lg border p-4"
                                    >
                                        {item.product ? (
                                            <>
                                                <img
                                                    src={item.product.image}
                                                    alt={item.product.name}
                                                    className="mb-3 h-48 w-full rounded-lg object-contain"
                                                />

                                                <h3 className="font-semibold">
                                                    {item.product.name}
                                                </h3>

                                                <p>
                                                    Цена:
                                                    {" "}
                                                    {item.price}
                                                    {" "}
                                                    сом
                                                </p>

                                                <p>
                                                    Количество:
                                                    {" "}
                                                    {item.quantity}
                                                </p>
                                            </>
                                        ) : (
                                            <>
                                                <p>
                                                    Информация о товаре недоступна
                                                </p>

                                                <p>
                                                    Цена:
                                                    {" "}
                                                    {item.price}
                                                    {" "}
                                                    сом
                                                </p>

                                                <p>
                                                    Количество:
                                                    {" "}
                                                    {item.quantity}
                                                </p>
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    )
}

export default OrdersPage