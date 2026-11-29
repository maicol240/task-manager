export default class TaskService {
  #taskRepository;
  #projectRepository;

  constructor(taskRepository, projectRepository) {
    this.#taskRepository = taskRepository;
    this.#projectRepository = projectRepository;
  }

  getTasksForDisplay() {
    const tasks = this.#taskRepository.getAllTasks();
    const projects = this.#projectRepository.getAllProjects();

    return tasks.map((task) => {
      const project = projects.find((p) => p.id === task.projectId);
      return { ...task, project: project?.name ?? task.project ?? null };
    });
  }

  addTask(task) {
    return this.#taskRepository.addTask(task);
  }

  deleteTask(taskId) {
    this.#taskRepository.deleteTask(taskId);
  }

  editTask(taskId, newData) {
    return this.#taskRepository.editTask(taskId, newData);
  }
}
