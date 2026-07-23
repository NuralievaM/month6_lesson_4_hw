export const getFilters = (searchParams) => {
    return {
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
}}

export const removeEmptyFields = (obj) =>
    Object.fromEntries(
        Object.entries(obj).filter(([, value]) => value)
    )