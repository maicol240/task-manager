import "./task-card.css";

export default function createTaskCard(
  task,
  handleTaskEdit,
  handleTaskDelete,
  handleTaskCompletion,
) {
  const taskCard = document.createElement("li");
  taskCard.className = "task-card";
  taskCard.dataset.taskId = task.id;

  taskCard.innerHTML = `
    <label class="check">
      <input class="check-box" type="checkbox" name="complete" />
    </label>
    <div class="task-data">
      <h3 class="task-title"></h3>
    </div>
    <span class="task-priority"></span>
    ${task.dueDate ? '<p class="due-date"></p>' : ""}
    ${task.project ? '<p class="project"></p>' : ""}
    <div class="actions">
      <button class="edit" type="button" aria-label="Edit task">✎</button>
      <button class="delete" type="button" aria-label="Delete task">×</button>
    </div>
  `;

  taskCard.querySelector(".task-title").textContent = task.title;
  const priorityBadge = taskCard.querySelector(".task-priority");
  const priority = task.priority.toLowerCase();
  priorityBadge.textContent =
    priority.charAt(0).toUpperCase() + priority.slice(1);
  priorityBadge.dataset.priority = priority;

  if (task.dueDate) {
    taskCard.querySelector(".due-date").textContent = task.dueDate;
  }

  if (task.project) {
    const projectBadge = taskCard.querySelector(".project");
    projectBadge.textContent = task.project;
    projectBadge.dataset.project = task.project.toLowerCase();
    if (task.projectColor) {
      projectBadge.dataset.projectColor = task.projectColor;
    }
  }

  const checkBox = taskCard.querySelector(".check-box");
  checkBox.checked = task.isComplete;
  checkBox.setAttribute("aria-label", `Complete ${task.title}`);
  checkBox.addEventListener("change", () => {
    const isComplete = checkBox.checked;
    try {
      handleTaskCompletion(task.id, isComplete);
    } catch (error) {
      checkBox.checked = !isComplete;
      throw error;
    }
  });

  taskCard.querySelector(".edit").addEventListener("click", () => {
    handleTaskEdit(task);
  });

  const taskDeleteButton = taskCard.querySelector(".delete");
  taskDeleteButton.addEventListener("click", function () {
    const taskCard = this.closest(".task-card");
    const taskId = taskCard.dataset.taskId;
    handleTaskDelete(taskId);
  });

  return taskCard;
}
