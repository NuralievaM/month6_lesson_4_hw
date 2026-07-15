import axios from "axios"

export const api = axios.create({
    baseURL: "https://shop-geeks.up.railway.app/api/v1"
})


export const authApi = axios.create({
    baseURL: "https://shop-geeks.up.railway.app/api/v1",
})

authApi.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})