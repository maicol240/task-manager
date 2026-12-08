export default class TaskService {
  #taskRepository;

  constructor(db) {
    this.#taskRepository = db;
  }

  getTasks() {
    return this.#taskRepository.getAllTasks();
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
}
