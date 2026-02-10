import { create } from "zustand";

export const useProjectStore = create((set) => ({
  selectedProjectId: undefined,
  projects: [],
  tasks: [],
  startAddProject: () => set({ selectedProjectId: null }),
  selectProject: (id) => set({ selectedProjectId: id }),
  cancelProject: () => set({ selectedProjectId: undefined }),
  addProject: (projectData) =>
    set((state) => {
      const newProject = { ...projectData, id: Math.random() };
      return {
        projects: [...state.projects, newProject],
        selectedProjectId: undefined,
      };
    }),
  deleteProject: () =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== state.selectedProjectId),
      tasks: state.tasks.filter((t) => t.projectId !== state.selectedProjectId),
      selectedProjectId: undefined,
    })),
  addTask: (text) =>
    set((state) => {
      if (state.selectedProjectId === undefined || state.selectedProjectId === null) {
        return state;
      }
      const newTask = {
        text,
        id: Math.random(),
        projectId: state.selectedProjectId,
      };
      return { tasks: [...state.tasks, newTask] };
    }),
  deleteTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),
}));
