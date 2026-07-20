import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addToCart } from "../../api/cart.api"

export const useAddToCart = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: addToCart,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["cart"],
            })
        },
    })
}