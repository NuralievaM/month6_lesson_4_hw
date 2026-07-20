import { useMutation, useQueryClient } from "@tanstack/react-query"
import { clearCart } from "../../api/cart.api"

export const useClearCart = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: clearCart,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["cart"],
            })
        },
    })
}