import renderTaskCard from "./task-card/task-card";
export default class TaskView {
  constructor() {
    this.taskList = document.querySelector(".task-list");
  }

  renderTaskList(tasks) {
    if (tasks.length > 0) {
      this.taskList.replaceChildren();
      tasks.foreach((t) => renderTaskCard(t));
    }
  }
}
