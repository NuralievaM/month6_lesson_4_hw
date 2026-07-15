import { useMutation, useQueryClient } from "@tanstack/react-query"
import { removeFromFavorites } from "../../api/favorites.api"

export const useRemoveFromFavorites = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: removeFromFavorites,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["products"],
            })

            queryClient.invalidateQueries({
                queryKey: ["favorites"],
            })
        },
    })
}