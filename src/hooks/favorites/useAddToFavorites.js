import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addToFavorites } from "../../api/favorites.api"

export const useAddToFavorites = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: addToFavorites,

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