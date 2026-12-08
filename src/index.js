import "./index.css";
import TaskView from "./view/task-view.js";
import SidebarView from "./view/sidebar-view.js";
import TaskController from "./controller/task-controller.js";
import TaskService from "./services/task-service.js";
import TaskRepository from "./db/task-repository.js";
import ProjectRepository from "./db/project-repository.js";

const taskRepository = new TaskRepository();
const projectRepository = new ProjectRepository();
const taskService = new TaskService(taskRepository, projectRepository);
const taskView = new TaskView();
const sidebarView = new SidebarView();
const taskController = new TaskController(taskView, taskService, sidebarView);

taskController.init();
