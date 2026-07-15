import Heading from "../components/Heading"
import ProductCard from "../components/ProductCard"
import { useProducts } from "../hooks/products/useProducts"

const Home = () => {
    const { data, isLoading, error } = useProducts()

    if (isLoading) {
        return <p className="text-gray-500">Загрузка...</p>
    }

    if (error) {
        return <p className="text-red-500">Ошибка загрузки товаров</p>
    }

    return (
        <>
            <Heading title="Главная" />

            <div className="grid grid-cols-3 gap-6">
                {data.data.map((product) => (
                    <ProductCard
                        key={product._id}
                        product={product}
                        showFavoriteButton
                    />
                ))}
            </div>
        </>
    )
}

export default Home