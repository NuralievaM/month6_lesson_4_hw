import { authApi } from "./api"

export const getFavorites = async () => {
    const response = await authApi.get("/favorites")

    return response.data
}

export const addToFavorites = async (productId) => {
    const response = await authApi.post("/favorites", {
        productId,
    })

    return response.data
}

export const removeFromFavorites = async (productId) => {
    const response = await authApi.delete(`/favorites/${productId}`)

    return response.data
}