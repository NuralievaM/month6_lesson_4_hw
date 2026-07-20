import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateCart } from "../../api/cart.api"

export const useUpdateCart = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: updateCart,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["cart"],
            })
        },
    })
}