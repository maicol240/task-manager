class TaskService {
  #taskRepository;

  constructor(db) {
    this.#taskRepository = db;
  }

  getAllTask() {
    return this.#taskRepository.getAllTask();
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
