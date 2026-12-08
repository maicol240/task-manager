export default class TaskRepository {
  #tasks;
  constructor() {
    this.#tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  }

  #save(tasks = this.#tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  /// will update task list for edits add or deletion

  getAllTasks() {
    return [...this.#tasks];
  }

  addTask(task) {
    const newTask = { ...task, id: crypto.randomUUID() };
    this.#tasks.push(newTask);

    this.#save();
    return { ...newTask };
  }

  deleteTask(taskId) {
    this.#tasks = this.#tasks.filter((task) => task.id != taskId);

    this.#save();
  }
  editTask(taskId, newData) {
    const index = this.#tasks.findIndex((task) => task.id === taskId);
    if (index === -1) return null;

    const editedTask = { ...this.#tasks[index], ...newData, id: taskId };
    const tasks = [...this.#tasks];
    tasks[index] = editedTask;
    this.#save(tasks);
    this.#tasks = tasks;
    return { ...editedTask };
  }
}
