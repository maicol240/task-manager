import createTaskCard from "./components/task-card/task-card";
import createTaskForm from "./components/task-form/task-form";
export default class TaskView {
  constructor() {
    this.taskList = document.querySelector(".task-list");
    this.formContainer = document.querySelector(".task-form");
    this.taskSummary = document.querySelector(".task-summary");
  }

  renderTaskList(tasks) {
    this.taskList.replaceChildren(
      ...tasks.map((task) =>
        createTaskCard(
          task,
          this.taskForm.edit,
          this.handleTaskDelete,
          this.handleTaskCompletion,
        ),
      ),
    );
    this.renderTaskSummary(tasks);
  }
  renderTaskSummary(tasks) {
    const complete = tasks.filter((task) => task.isComplete).length;
    this.taskSummary.textContent = `${tasks.length - complete} open • ${complete} complete`;
  }
  bindTaskCompletion(completionHandler) {
    this.handleTaskCompletion = completionHandler;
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
