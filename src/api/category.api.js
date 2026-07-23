
import { authApi } from "./api"

export const getCategories = async () => {
    const { data } = await authApi.get("/categories")
    return data.data
}