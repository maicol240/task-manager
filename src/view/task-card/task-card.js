import "./task-card.css";

const taskList = document.querySelector(".task-list");

export default function renderTaskCard(task) {
  const taskCard = document.createElement("li");
  taskCard.className = "task-card";
  taskCard.dataset.taskId = task.id;

  taskCard.innerHTML = `
  
  <input class="check-box" type="checkbox" name="complete" > 
<div class="task-data">
<h3 class="task-title">${task.title}</h3>
<p class= "task-description">taskDescription</p>
<div class="task-meta">
<p class="due-date">${task.dueDate} </p>
<p class="project"> ${task.project}</p>
</div>

</div>
<div class="task-priority">${task.priority}</div>

<div class="actions">
<button class="edit"> edit </button>
<button class= "delete" > delete </button>

</div>



`;

  const checkBox = taskCard.querySelector(".check-box");
  checkBox.checked = task.isComplete;

  taskList.appendChild(taskCard);
}

function updateTaskCard(cardNode, newData) {
  cardNode.querySelector(".task-title").textContent = newData.title;
  cardNode.querySelector("task-description").textContent = newData.description;
  cardNode.querySelector(".due-date").textContent = newData.dueDate;
  cardNode.querySelector(".task-priority").textContent = newData.priority;
}
