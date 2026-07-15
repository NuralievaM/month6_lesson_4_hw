import { useMutation } from "@tanstack/react-query"
import { signIn } from "../../api/auth.api"

export const useLogin = () => {
    return useMutation({
        mutationFn: signIn,

        onSuccess: (data) => {
            localStorage.setItem("token", data.accessToken)
        },
    })
}