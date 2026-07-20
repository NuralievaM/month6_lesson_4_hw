import { authApi } from "./api"

export const getProfile = async () => {
    const { data } = await authApi.get("auth/profile")

    return data
}