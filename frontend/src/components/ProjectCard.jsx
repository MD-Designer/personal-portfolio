const ProjectCard = ({ item }) => {
  return (
    <div className="border p-4">
      <h2>{item.title}</h2>
      <p>{item.description}</p>
      <span>{item.featured}</span>
    </div>
  );
};

export default ProjectCard;
