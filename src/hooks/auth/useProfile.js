import { useQuery } from "@tanstack/react-query"
import { getProfile } from "../../api/profile.api"

export const useProfile = () => {
    const token = localStorage.getItem("token")
    return useQuery({
        queryKey: ["profile"],
        queryFn: getProfile,
        enabled: !!token
    })
}