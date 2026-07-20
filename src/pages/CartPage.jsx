import UnauthorizedModal from "../components/UnauthorizedModal"
import { useCart } from "../hooks/cart/useCart"
import { useUpdateCart } from "../hooks/cart/useUpdateCart"
import { useRemoveFromCart } from "../hooks/cart/useRemoveFromCart"
import { useClearCart } from "../hooks/cart/useClearCart"
import { useNavigate } from "react-router-dom"
import { useAuthStore} from "../store/useAuthStore"

const CartPage = () => {
  const { data, isLoading, error } = useCart()
  const { mutate: updateCart } = useUpdateCart()
  const { mutate: removeFromCart } = useRemoveFromCart()
  const { mutate: clearCart } = useClearCart()
  const navigate = useNavigate()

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
    <div className="mx-auto max-w-7xl p-8">
      <h1 className="mb-8 text-4xl font-bold">
        Корзина
      </h1>
      {cart.length > 0 && (
        <button
          className="mb-6 rounded-lg bg-red-500 px-4 py-2 text-white cursor-pointer"
          onClick={handleClearCart}
        >
          Очистить корзину
        </button>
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
                    className="rounded bg-gray-200 px-3 py-1 cursor-pointer"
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
                    className="rounded bg-gray-200 px-3 py-1 cursor-pointer"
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
                  className="w-full rounded-lg bg-red-500 py-2 text-white cursor-pointer"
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