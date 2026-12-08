export default class TaskController {
  constructor(taskView, taskService) {
    this.taskView = taskView;
    this.taskService = taskService;
  }

  init() {
    this.taskView.bindAddTask(this.handleTaskSubmit);
    this.taskView.bindDeleteTask(this.handleTaskDelete);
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

  renderTasks() {
    this.taskView.renderTaskList(this.taskService.getTasks());
  }
}
