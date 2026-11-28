import { useQuery } from "@tanstack/react-query";
import api from "../lib/axios";

const fetchMe = async () => {
  const { data } = await api.get("/auth/me");
  return data.user;
};

export const useAuth = () =>
  useQuery({
    queryKey: ["auth", "me"],
    queryFn: fetchMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });