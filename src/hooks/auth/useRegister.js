import { useMutation } from "@tanstack/react-query"
import { signUp } from "../../api/auth.api"

export const useRegister = () => {
    return useMutation({
        mutationFn: signUp
    })
}