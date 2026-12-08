export default class TaskController {
  constructor(taskView, taskService, sidebarView) {
    this.taskView = taskView;
    this.taskService = taskService;
    this.sidebarView = sidebarView;
    this.activeProjectId = null;
    this.activeTaskFilter = "all";
  }

  init() {
    this.taskView.bindAddTask(this.handleTaskSubmit);
    this.taskView.bindDeleteTask(this.handleTaskDelete);
    this.taskView.bindTaskCompletion(this.handleTaskCompletion);
    this.sidebarView.bindTaskFilters(this.handleTaskFilterSelect);
    this.sidebarView.bindProjects({
      add: this.handleProjectAdd,
      select: this.handleProjectSelect,
      remove: this.handleProjectDelete,
    });
    this.renderTaskContext();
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
    const tasks = this.getVisibleTasks();
    if (this.activeTaskFilter === "all") {
      this.taskView.renderTaskSummary(tasks);
    } else {
      this.taskView.renderTaskList(tasks);
    }
  };

  handleTaskFilterSelect = (filter) => {
    this.activeTaskFilter = filter;
    this.activeProjectId = null;
    this.renderTaskContext();
  };

  handleProjectAdd = (name) => {
    const project = this.taskService.addProject(name);
    this.handleProjectSelect(project.id);
  };

  handleProjectSelect = (projectId) => {
    this.activeProjectId = projectId;
    this.activeTaskFilter = "all";
    this.renderTaskContext();
    this.sidebarView.focusCurrentView();
  };

  handleProjectDelete = (projectId) => {
    const deletedTaskIds = this.taskService.deleteProject(projectId);
    this.taskView.resetEditForDeletedTasks(deletedTaskIds);
    if (this.activeProjectId === projectId) this.activeProjectId = null;
    this.renderTaskContext();
    this.sidebarView.focusCurrentView();
  };

  renderTaskContext() {
    const projects = this.taskService.getProjects();
    const activeProject = projects.find(
      ({ id }) => id === this.activeProjectId,
    );
    const filterLabel = this.sidebarView.renderTaskFilters(
      activeProject ? null : this.activeTaskFilter,
    );
    this.sidebarView.renderProjects(
      projects,
      this.activeProjectId,
      this.taskService.hasProjectSpace(),
    );
    this.taskView.setContext(
      activeProject?.name ?? filterLabel,
      projects,
      this.activeProjectId,
    );
    this.renderTasks();
  }

  getVisibleTasks() {
    const tasks = this.taskService.getTasks();
    if (this.activeProjectId !== null) {
      return tasks.filter((task) => task.projectId === this.activeProjectId);
    }
    if (this.activeTaskFilter === "completed") {
      return tasks.filter((task) => task.isComplete);
    }
    if (this.activeTaskFilter === "all") return tasks;

    const now = new Date();
    const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
      .map((part) => String(part).padStart(2, "0"))
      .join("-");
    return tasks.filter(({ dueDate, isComplete }) => {
      if (isComplete || !dueDate) return false;
      return this.activeTaskFilter === "today"
        ? dueDate === today
        : dueDate > today;
    });
  }

  renderTasks() {
    this.taskView.renderTaskList(this.getVisibleTasks());
  }
}
