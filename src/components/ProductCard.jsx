import { Link } from "react-router-dom"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { useState } from "react"
import { useAddToFavorites } from "../hooks/favorites/useAddToFavorites"
import { useRemoveFromFavorites } from "../hooks/favorites/useRemoveFromFavorites"
import { useAddToCart } from "../hooks/cart/useAddToCart"
import UnauthorizedModal from "./UnauthorizedModal"

const ProductCard = ({ product, showFavoriteButton = false }) => {

    const isFavorite = product.isFavorite
    const [isModalOpen, setIsModalOpen] = useState(false)
    const { mutate: addFavorite } = useAddToFavorites()
    const { mutate: removeFavorite } = useRemoveFromFavorites()
    const { mutate: addToCart } = useAddToCart()
    const handleFavorite = (e) => {

        e.preventDefault()
        e.stopPropagation()

        const token = localStorage.getItem("token")

        if (!token) {
            setIsModalOpen(true)
            return
        }

        if (product.isFavorite) {
            removeFavorite(product._id)
        } else {
            addFavorite(product._id)
        }

    }


    const handleAddToCart = (e) => {
        e.preventDefault()
        e.stopPropagation()

        const token = localStorage.getItem("token")

        if (!token) {
            setIsModalOpen(true)
            return
        }

        addToCart({
            productId: product._id,
            quantity: 1,
        })
    }

    return (
        <>
            <UnauthorizedModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            <Link
                to={`/products/${product._id}`}
                className="block text-inherit no-underline"
            >
                <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-200  hover:shadow-lg">


                    {showFavoriteButton && (
                        <button
                            className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-white p-2 shadow"
                            onClick={handleFavorite}
                        >
                            {isFavorite ? (
                                <FaHeart size={24} />
                            ) : (
                                <FaRegHeart size={24} />
                            )}
                        </button>
                    )}

                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-64 w-full object-cover"
                    />

                    <div className="space-y-3 p-5">
                        <h2 className="text-xl font-semibold">
                            {product.name}
                        </h2>

                        <p className="text-sm text-gray-500">
                            {product.description}
                        </p>

                        <p className="text-2xl font-bold">
                            {product.price} сом
                        </p>
                        <button
                            onClick={handleAddToCart}
                            className="w-full rounded-lg bg-black px-4 py-2 text-white cursor-pointer transition hover:opacity-90"
                        >
                            Добавить в корзину
                        </button>
                        <div className="space-y-1 text-sm text-gray-600">
                            <p>
                                <span className="font-medium">Категория:</span>{" "}
                                {product.category.name}
                            </p>

                            <p>
                                <span className="font-medium">В наличии:</span>{" "}
                                {product.stock}
                            </p>
                        </div>
                    </div>
                </div>

            </Link>
        </>
    )
}

export default ProductCard