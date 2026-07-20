import { api } from "./api"

export const signUp = async (signUpData) => {
    const response = await api.post("/auth/sign-up", signUpData)
    return response.data
}

export const signIn = async (signInData) => {
    const response = await api.post("/auth/sign-in", signInData)
    return response.data
}

export const logout = async () => {
    const { data } = await api.post("auth/logout")

    return data
}