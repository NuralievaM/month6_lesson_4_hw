import Heading from "../components/Heading"
import { useAuthStore} from "../store/useAuthStore"
import UnauthorizedModal from "../components/UnauthorizedModal"
import { useNavigate } from "react-router-dom"

const OrdersPage = () => {
    const navigate=useNavigate()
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
    const orders = []
    return (
        <>
            <Heading title="Заказы" />
            {orders.length === 0 ? (
                <p className="text-gray-500">Список заказов пуст</p>
            ) : (
                <div></div>
            )}
        </>
    )
}

export default OrdersPage