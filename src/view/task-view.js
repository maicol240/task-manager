import createTaskCard from "./components/task-card/task-card";
import createTaskForm from "./components/task-form/task-form";
export default class TaskView {
  constructor() {
    this.taskList = document.querySelector(".task-list");
    this.formContainer = document.querySelector(".task-form");
  }

  renderTaskList(tasks) {
    this.taskList.replaceChildren(
      ...tasks.map((task) =>
        createTaskCard(task, this.handleTaskEdit, this.handleTaskDelete),
      ),
    );
  }
  bindAddTask(addTaskHandler) {
    createTaskForm(this.formContainer, addTaskHandler);
  }
  bindDeleteTask(deleteTaskHandler) {
    this.handleTaskDelete = deleteTaskHandler;
  }
}
