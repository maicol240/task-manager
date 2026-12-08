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
        createTaskCard(task, this.taskForm.edit, this.handleTaskDelete),
      ),
    );
  }
  bindAddTask(submitTaskHandler) {
    this.taskForm = createTaskForm(this.formContainer, submitTaskHandler);
  }
  bindDeleteTask(deleteTaskHandler) {
    this.handleTaskDelete = (taskId) => {
      deleteTaskHandler(taskId);
      if (this.taskForm.editingTaskId === taskId) {
        this.taskForm.reset();
      }
    };
  }
}
