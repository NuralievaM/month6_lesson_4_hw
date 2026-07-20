import { authApi } from "./api"

export const getCart = async () => {
    const { data } = await authApi.get("/cart")
    return data
}

export const addToCart = async ({ productId, quantity }) => {
    const { data } = await authApi.post("/cart", {
        productId,
        quantity,
    })

    return data
}

export const updateCart = async ({ productId, quantity }) => {
    const { data } = await authApi.patch(`/cart/${productId}`, {
        quantity,
    })

    return data
}

export const clearCart = async () => {
    const { data } = await authApi.delete("/cart")
    return data
}

export const removeFromCart = async (productId) => {
    const { data } = await authApi.delete(`/cart/${productId}`)
    return data
}