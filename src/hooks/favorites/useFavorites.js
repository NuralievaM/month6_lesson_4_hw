import { useQuery } from "@tanstack/react-query"
import { getFavorites } from "../../api/favorites.api"

export const useFavorites = () => {
    const token = localStorage.getItem("token")
    return useQuery({
        queryKey: ["favorites"],
        queryFn: getFavorites,
        enabled: !!token,
        retry: false,
    })
}