import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import { getFilters, removeEmptyFields } from "../utils/filter"
import { useCategories } from "../hooks/products/useCategories"

const Filter = () => {
    const [searchParams, setSearchParams] = useSearchParams()

    const [filters, setFilters] = useState(getFilters(searchParams))

    const { data: categories } = useCategories()

    const handleChange = (key, value) => {
        setFilters((prev) => ({
            ...prev,
            [key]: value,
        }))
    }

    const handleApply = () => {
        setSearchParams(removeEmptyFields(filters))
    }

    const handleReset = () => {
        setFilters({
            search: "",
            category: "",
            minPrice: "",
            maxPrice: "",
        })

        setSearchParams({})
    }

    return (
        <div className="mb-8 flex flex-wrap gap-4">
            <input
                placeholder="Поиск..."
                value={filters.search}
                onChange={(e) =>
                    handleChange("search", e.target.value)
                }
            />

            <select
                value={filters.category}
                onChange={(e) =>
                    handleChange("category", e.target.value)
                }
            >
                <option value="">Все категории</option>

                {categories?.map((category) => (
                    <option
                        key={category._id}
                        value={category._id}
                    >
                        {category.name}
                    </option>
                ))}
            </select>

            <input
                type="number"
                placeholder="От"
                value={filters.minPrice}
                onChange={(e) =>
                    handleChange("minPrice", e.target.value)
                }
            />

            <input
                type="number"
                placeholder="До"
                value={filters.maxPrice}
                onChange={(e) =>
                    handleChange("maxPrice", e.target.value)
                }
            />

            <button onClick={handleApply}>
                Применить
            </button>

            <button onClick={handleReset}>
                Сбросить
            </button>
        </div>
    )
}

export default Filter