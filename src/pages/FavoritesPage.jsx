import ProductCard from "../components/ProductCard"
import UnauthorizedModal from "../components/UnauthorizedModal"
import { useFavorites } from "../hooks/favorites/useFavorites"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "../store/useAuthStore"


const FavoritesPage = () => {
  const { data, isLoading, error } = useFavorites()
  const navigate = useNavigate()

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


  const favorites = data?.data?.products || []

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
        Избранное
      </h1>

      {favorites.length === 0 ? (
        <p className="text-gray-500">
          У вас пока нет избранных товаров
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {favorites.map((product) => (
            <ProductCard
              key={product._id}
              product={{
                ...product,
                isFavorite: true,
              }}
              showFavoriteButton
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default FavoritesPage