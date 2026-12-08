export default class TaskController {
  constructor(taskView, taskService) {
    this.taskView = taskView;
    this.taskService = taskService;
  }

  init() {
    this.taskView.bindAddTask(this.handleTaskSubmit);
    this.renderTasks();
  }
  handleTaskSubmit = (taskData) => {
    this.taskService.addTask(taskData);
    this.renderTasks();
  };
  renderTasks() {
    this.taskView.renderTaskList(this.taskService.getTasks());
  }
}
