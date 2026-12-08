export default class TaskController {
  constructor(taskView, taskService) {
    this.taskView = taskView;
    this.taskService = taskService;
  }

  init() {
    this.taskView.bindAddTask(this.handleTaskSubmit);
    this.taskView.bindDeleteTask(this.handleTaskDelete);
    this.taskView.bindTaskCompletion(this.handleTaskCompletion);
    this.renderTasks();
  }
  handleTaskSubmit = (taskData, taskId) => {
    if (taskId === null) {
      this.taskService.addTask(taskData);
    } else {
      this.taskService.editTask(taskId, taskData);
    }
    this.renderTasks();
  };
  handleTaskDelete = (taskId) => {
    this.taskService.deleteTask(taskId);
    this.renderTasks();
  };
  handleTaskCompletion = (taskId, isComplete) => {
    this.taskService.editTask(taskId, { isComplete });
    this.taskView.renderTaskSummary(this.taskService.getTasks());
  };

  renderTasks() {
    this.taskView.renderTaskList(this.taskService.getTasks());
  }
}
