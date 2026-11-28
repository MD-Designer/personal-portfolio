import ProjectCard from "../components/ProjectCard";
import useProject from "../hooks/useProject";

const Projects = () => {
  const { data: projects, isPending, isError } = useProject();

  if (isPending) return <div className="pt-20">Loading...</div>;
  if (isError) return <div className="pt-20">Something went wrong.</div>;

  return (
    <div className="pt-20">
      {projects.map((item) => (
        <ProjectCard key={item._id} item={item} />
      ))}
    </div>
  );
};

export default Projects;
