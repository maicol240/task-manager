const MAX_PROJECTS = 3;

export default class TaskService {
  #taskRepository;
  #projectRepository;

  constructor(taskRepository, projectRepository) {
    this.#taskRepository = taskRepository;
    this.#projectRepository = projectRepository;
  }

  getTasks() {
    const projects = this.getProjects();
    return this.#taskRepository.getAllTasks().map((task) => {
      if (!task.projectId) return task;

      const project = projects.find(({ id }) => id === task.projectId);
      return {
        ...task,
        projectId: project?.id ?? null,
        project: project?.name ?? null,
        projectColor: project?.color ?? null,
      };
    });
  }

  addTask(task) {
    return this.#taskRepository.addTask(task);
  }

  deleteTask(taskId) {
    this.#taskRepository.deleteTask(taskId);
  }

  editTask(taskId, newData) {
    this.#taskRepository.editTask(taskId, newData);
  }

  getProjects() {
    return this.#projectRepository.getAllProjects();
  }

  hasProjectSpace() {
    return this.getProjects().length < MAX_PROJECTS;
  }

  addProject(name) {
    if (!this.hasProjectSpace()) {
      throw new Error("You can have up to 3 projects.");
    }
    const trimmedName = name.trim();
    if (!trimmedName) {
      throw new Error("Enter a project name.");
    }
    if (
      this.getProjects().some(
        (project) => project.name.toLowerCase() === trimmedName.toLowerCase(),
      )
    ) {
      throw new Error("A project with this name already exists.");
    }
    return this.#projectRepository.addProject({ name: trimmedName });
  }

  deleteProject(projectId) {
    const projects = this.getProjects();
    if (!projects.some((project) => project.id === projectId)) return [];

    this.#projectRepository.deleteProject(projectId);
    try {
      return this.#taskRepository.deleteProjectTasks(projectId);
    } catch (error) {
      this.#projectRepository.replaceProjects(projects);
      throw error;
    }
  }
}
