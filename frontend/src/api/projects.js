import api from "../lib/axios";

const fetchProjects = async () => {
  const { data } = await api.get("/projects");
  return data.projects;
};

export const createProject = async (formData) => {
  const { data } = await api.post("/projects", formData);
  return data;
};



export default fetchProjects;