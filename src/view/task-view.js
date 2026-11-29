import createTaskCard from "./task-card/task-card";
export default class TaskView {
  constructor() {
    this.taskList = document.querySelector(".task-list");
    this.main = document.querySelector("main");
  }

  renderTaskList(tasks) {
    if (tasks.length > 0) {
      this.taskList.replaceChildren();
      tasks.forEach((t) => this.main.appendChild(createTaskCard(t)));
    }
  }
}
