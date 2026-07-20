import { create } from "zustand"

export const useAuthStore = create((set) => ({
    isAuth: false,
    user: null,

    setAuth: (bool) =>
        set({
            isAuth: bool,
        }),

    setUser: (userData) =>
        set({
            user: userData,
        }),

    clear: () => {
        localStorage.removeItem("token")

        set({
            isAuth: false,
            user: null,
        })
    },
}))