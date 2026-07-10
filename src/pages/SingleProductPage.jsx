
import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useProduct } from "../hooks/products/useProduct"

const SingleProductPage = () => {
    const { id } = useParams()
    const { data: product, isLoading, error } = useProduct(id)
    const navigate = useNavigate()

    useEffect(() => {
        if (error) {
            const timer = setTimeout(() => {
                navigate("/", { replace: true })
            }, 5000)

            return () => clearTimeout(timer)
        }
    }, [error, navigate])

    if (isLoading) {
        return <p>Загрузка...</p>
    }

    if (error) {
        return <p>Страница не найдена. Через 5 секунд вы будете перенаправлены на главную.</p>
    }

    return (
        <div className="mx-auto flex max-w-6xl gap-10">
            <div className="flex w-1/2 justify-center">
                <div className="h-[500px] w-[500px] overflow-hidden rounded-xl  bg-white">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain"
                    />
                </div>
            </div>

            <div className="flex w-1/2 flex-col justify-center space-y-5">
                <h1 className="text-4xl font-bold">
                    {product.name}
                </h1>

                <p className="text-3xl font-semibold text-600">
                    {product.price} сом
                </p>

                <p className="text-gray-600">
                    {product.description}
                </p>

                <div className="space-y-2 ">
                    <p>
                        <span className="font-semibold">Категория:</span> {product.category.name}
                    </p>

                    <p>
                        <span className="font-semibold">В наличии:</span> {product.stock}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SingleProductPage