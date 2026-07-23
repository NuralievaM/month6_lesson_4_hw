import { useState } from "react"
import OrderFormModal from "../components/OrderFormModal"
import UnauthorizedModal from "../components/UnauthorizedModal"
import { useCart } from "../hooks/cart/useCart"
import { useUpdateCart } from "../hooks/cart/useUpdateCart"
import { useRemoveFromCart } from "../hooks/cart/useRemoveFromCart"
import { useClearCart } from "../hooks/cart/useClearCart"
import { useCreateOrder } from "../hooks/orders/useCreateOrder"

import { useNavigate } from "react-router-dom"
import { useAuthStore } from "../store/useAuthStore"
import { calculateTotalPrice } from "../utils/calculateTotalPrice"
import { toast } from "react-toastify"

const CartPage = () => {
  const { data, isLoading, error } = useCart()
  const { mutate: updateCart } = useUpdateCart()
  const { mutate: removeFromCart } = useRemoveFromCart()
  const { mutate: clearCart } = useClearCart()
  const { mutate: createOrder, isPending } = useCreateOrder()

  const navigate = useNavigate()

  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleIncrease = (productId, quantity) => {
    updateCart({
      productId,
      quantity: quantity + 1,
    })
  }

  const handleDecrease = (productId, quantity) => {
    if (quantity > 1) {
      updateCart({
        productId,
        quantity: quantity - 1,
      })
    }
  }

  const handleRemove = (productId) => {
    removeFromCart(productId)
  }

  const handleClearCart = () => {
    clearCart()
  }

  const handleCreateOrder = ({ deliveryAddress, comment }) => {
    const items = cart.map((item) => ({
      productId: item.product._id,
      quantity: item.quantity,
      price: item.product.price,
    }))

    createOrder({ items, deliveryAddress, comment },
      {
        onSuccess: () => {
          toast.success("Заказ успешно оформлен!")
          clearCart()
          setIsModalOpen(false)
          setTimeout(() => { navigate("/orders") }, 1500)
        },
      }
    )
  }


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

  const cart = data?.data?.items || []
  const totalPrice = calculateTotalPrice(cart)

  if (isLoading && !error) {
    return <p className="text-gray-500">Загрузка...</p>
  }

  return (
    <div className="mx-auto max-w-7xl p-8">
      <h1 className="mb-8 text-4xl font-bold">
        Корзина
      </h1>
      {cart.length > 0 && (
        <>
          <p className="mb-4 text-2xl font-bold">
            Общая сумма: {totalPrice} сом
          </p>
           <OrderFormModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmit={handleCreateOrder}
            isPending={isPending}
          />
           <div className="mb-6 flex gap-4">
          <button
            className="mb-6 rounded-lg bg-blue-500 px-4 py-2 text-white "
            onClick={() => setIsModalOpen(true)}
          >
            Оформить заказ
          </button>
          <button
            className="mb-6 rounded-lg bg-red-500 px-4 py-2 text-white "
            onClick={handleClearCart}
          >
            Очистить корзину
          </button>
          </div>
        </>
      )}
      {cart.length === 0 ? (
        <p className="text-gray-500">
          Ваша корзина пуста
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cart.map((item) => (
            <div
              key={item.product._id}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="h-64 w-full object-cover"
              />

              <div className="space-y-3 p-5">
                <h2 className="text-xl font-semibold">
                  {item.product.name}
                </h2>

                <p className="text-2xl font-bold">
                  {item.product.price} сом
                </p>

                <p className="text-gray-600">
                  Количество: {item.quantity}
                </p>

                <p className="font-semibold">
                  Итого:{" "}
                  {item.product.price * item.quantity} сом
                </p>
                <div className="flex items-center gap-3">
                  <button
                    className="rounded bg-gray-200 px-3 py-1"
                    onClick={() =>
                      handleDecrease(
                        item.product._id,
                        item.quantity
                      )
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    className="rounded bg-gray-200 px-3 py-1"
                    onClick={() =>
                      handleIncrease(
                        item.product._id,
                        item.quantity
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="w-full rounded-lg bg-red-500 py-2 text-white"
                  onClick={() => handleRemove(item.product._id)}
                >
                  Удалить товар
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CartPage