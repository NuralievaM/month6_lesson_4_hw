import { Link } from "react-router-dom"

const ProductCard = ({ product }) => {
    return (
        <Link
            to={`/products/${product._id}`}
            className="block text-inherit no-underline"
        >
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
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
    )
}

export default ProductCard