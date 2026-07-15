import { authApi } from "./api"

export const getProducts = async (params={}) => {
    const response = await authApi.get("/products", {
        params
    })
    return response.data
}

export const getProductById = async (id) => {
    const response = await authApi.get(`/products/${id}`)
    return response.data.data
}