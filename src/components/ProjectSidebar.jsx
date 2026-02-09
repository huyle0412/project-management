import Button from "./Button";
export default function ProjectSidebar({
  onStartAddProject,
  projects,
  onSelectProject,
  selectedProjectId,
}) {
  return (
    <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
      <h2 className="mb-8 font-blod uppercase md:text-xl text-stone-200">
        Project
      </h2>
      <div>
        <Button onClick={onStartAddProject}>Create new project</Button>
      </div>
      <ul>
        {projects.map((project) => {
          let cssClasses ='w-full text-left px-2 py-1 rouded-sm my-1 text-stone-400 hover:text-stone-50 hover:bg-stone-700';
          if (project.id === selectedProjectId) {
            cssClasses += ' bg-stone-700 text-stone-200';
          } else {
            cssClasses += ' text-stone-400'
          }
          return (
            <li key={project.id}>
              <button
                className={cssClasses}
                onClick={() => onSelectProject(project.id)}
              >
                {project.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
