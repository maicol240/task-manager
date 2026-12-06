import createTaskCard from "./task-card/task-card";
export default class TaskView {
  constructor() {
    this.taskList = document.querySelector(".task-list");
  }

  renderTaskList(tasks) {
    this.taskList.replaceChildren(...tasks.map((task) => createTaskCard(task)));
  }
}
