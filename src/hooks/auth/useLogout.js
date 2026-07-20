import { useMutation } from "@tanstack/react-query"
import { logout } from "../../api/auth.api"
import { useAuthStore } from "../../store/useAuthStore"
import { useNavigate } from "react-router-dom"

export const useLogout = () => {
    const navigate = useNavigate()
    const clear = useAuthStore(
        (state) => state.clear
    )

    return useMutation({
        mutationFn: logout,

        onSuccess: () => {
            clear()
            navigate("/")
        },

        onError: () => {
            clear()
            navigate("/")
        },
    })
}