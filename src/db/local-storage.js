export default class LocalStorageRepository {
  #tasks;
  constructor() {
    this.#tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  }

  #save() {
    localStorage.setItem("tasks", JSON.stringify(this.#tasks));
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
    const editedTask = this.#tasks.find((t) => t.id === taskId);
    if (!editedTask) return null;

    Object.assign(editedTask, newData);
    this.save();
    return { ...editedTask };
  }
}
