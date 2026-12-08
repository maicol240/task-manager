export default class TaskRepository {
  #tasks;
  constructor() {
    this.#tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  }

  #save(tasks = this.#tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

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

  deleteProjectTasks(projectId) {
    const deletedTaskIds = this.#tasks
      .filter((task) => task.projectId === projectId)
      .map((task) => task.id);
    if (!deletedTaskIds.length) return deletedTaskIds;

    const remainingTasks = this.#tasks.filter(
      (task) => task.projectId !== projectId,
    );
    this.#save(remainingTasks);
    this.#tasks = remainingTasks;
    return deletedTaskIds;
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
