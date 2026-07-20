import { useMutation } from "@tanstack/react-query"
import { signIn } from "../../api/auth.api"
import { useAuthStore } from "../../store/useAuthStore"

export const useLogin = () => {
    const setAuth = useAuthStore(
        (state) => state.setAuth
    )
    return useMutation({
        mutationFn: signIn,

        onSuccess: (data) => {
            localStorage.setItem("token", data.accessToken)
            setAuth(true)
        },
    })
}


