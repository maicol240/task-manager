import createTaskCard from "./components/task-card/task-card";
import createTaskForm from "./components/task-form/task-form";
export default class TaskView {
  constructor() {
    this.taskList = document.querySelector(".task-list");
    this.formContainer = document.querySelector(".task-form");
    this.taskSummary = document.querySelector(".task-summary");
    this.heading = document.querySelector("main header h1");
  }

  setContext(title, projects, projectId) {
    this.heading.textContent = title;
    this.taskForm.setProjects(projects, projectId ?? "");
  }

  renderTaskList(tasks) {
    const focusWasInList = this.taskList.contains(document.activeElement);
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
    if (focusWasInList) {
      (this.taskList.querySelector(".check-box") ?? this.heading).focus();
    }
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
      this.resetEditForDeletedTasks([taskId]);
    };
  }
  resetEditForDeletedTasks(taskIds) {
    if (taskIds.includes(this.taskForm.editingTaskId)) {
      this.taskForm.reset();
    }
  }
}
