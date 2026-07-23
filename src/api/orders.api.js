import { authApi } from "./api"

export const getOrders = async () => {
    const response = await authApi.get("/orders")

    return response.data.data
}

export const createOrder = async (orderData) => {
    const response = await authApi.post("/orders", orderData)

    return response.data
}
