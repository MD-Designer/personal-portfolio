import { useQuery } from "@tanstack/react-query"
import fetchProjects from "../api/projects"


const useProject = () => {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects
  })
}

export default useProject