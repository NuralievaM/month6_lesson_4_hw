import Heading from "../components/Heading"

const OrdersPage=()=> {
    const orders=[]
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