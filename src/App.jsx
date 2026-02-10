import NewProject from "./components/NewProject";
import ProjectSidebar from "./components/ProjectSidebar";
import NoProjectSelected from "./components/NoProjectSelected";
import SelectedProject from "./components/SelectedProject";
import { useProjectStore } from "./store/ProjectStore";

function App() {
  const selectedProjectId = useProjectStore((state) => state.selectedProjectId);
  const projects = useProjectStore((state) => state.projects);
  const tasks = useProjectStore((state) => state.tasks);
  const startAddProject = useProjectStore((state) => state.startAddProject);
  const selectProject = useProjectStore((state) => state.selectProject);
  const addProject = useProjectStore((state) => state.addProject);
  const cancelProject = useProjectStore((state) => state.cancelProject);
  const deleteProject = useProjectStore((state) => state.deleteProject);
  const addTask = useProjectStore((state) => state.addTask);
  const deleteTask = useProjectStore((state) => state.deleteTask);

  const selectedProject = projects.find((p) => p.id === selectedProjectId);
  const selectedTasks = tasks.filter((t) => t.projectId === selectedProjectId);

  let content = null;
  if (selectedProjectId === null) {
    content = <NewProject onAdd={addProject} onCancel={cancelProject} />;
  } else if (selectedProjectId === undefined || !selectedProject) {
    content = <NoProjectSelected onStartAddProject={startAddProject} />;
  } else {
    content = (
      <SelectedProject
        project={selectedProject}
        onDeleteTask={deleteTask}
        onAddTask={addTask}
        onDelete={deleteProject}
        tasks={selectedTasks}
      />
    );
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectSidebar
        projects={projects}
        onStartAddProject={startAddProject}
        onSelectProject={selectProject}
        selectedProjectId={selectedProjectId}
      />
      {content}
    </main>
  );
}

export default App;
