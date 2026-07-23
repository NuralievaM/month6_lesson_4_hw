import Filter from "../components/Filter"
import Heading from "../components/Heading"
import ProductCard from "../components/ProductCard"
import { useProducts } from "../hooks/products/useProducts"
import { useSearchParams } from "react-router-dom"
import { removeEmptyFields, getFilters } from "../utils/filter"

const Home = () => {
    const [searchParams] = useSearchParams()
    const filters = removeEmptyFields(getFilters(searchParams))
    const { data, isLoading, error } = useProducts(filters)

    const hasFilters = Object.keys(filters).length > 0

    if (error) {
        return <p className="text-red-500">Ошибка загрузки товаров</p>
    }



    return (
        <>
            <Heading title="Главная" />
            <Filter />
            {isLoading ? (
                <p className="text-gray-500">
                    Загрузка...
                </p>
            )
                : data.data.length === 0 ? (
                    hasFilters ? (
                        <p>Нет совпадений по выбранным фильтрам</p>
                    ) : (
                        <p>Товары отсутствуют</p>
                    )
                )
                    : (
                        <div className="grid grid-cols-3 gap-6">
                            {data.data.map((product) => (
                                <ProductCard
                                    key={product._id}
                                    product={product}
                                    showFavoriteButton
                                />
                            ))}
                        </div>
                    )}
        </>
    )
}

export default Home