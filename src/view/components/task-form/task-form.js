import "./task-form.css";

const createTaskForm = (taskForm, submitTaskHandler) => {
  taskForm.innerHTML = `
    <h2>Add New Task</h2>
    <div class="field-container">
      <div class="form-field title-field">
        <input
          type="text"
          placeholder="What needs to be done?"
          name="title"
          id="title"
          aria-label="Task title"
          required
          minlength="3"
        />
      </div>

      <div class="form-actions">
        <div class="form-field">
          <input type="date" name="due-date" id="due-date" aria-label="Due date" />
        </div>
        <div class="form-field">
          <select name="priority" id="priority" aria-label="Priority">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div class="form-field">
          <select name="project" id="project" aria-label="Project">
            <option value="">No project</option>
          </select>
        </div>
        <button type="submit">+ Add Task</button>
      </div>
      <button type="button" class="cancel-edit" hidden>Cancel</button>
    </div>
  `;

  const heading = taskForm.querySelector("h2");
  const submitButton = taskForm.querySelector('button[type="submit"]');
  const cancelButton = taskForm.querySelector(".cancel-edit");
  const titleInput = taskForm.elements.namedItem("title");
  const dateInput = taskForm.elements.namedItem("due-date");
  const prioritySelect = taskForm.elements.namedItem("priority");
  const projectSelect = taskForm.elements.namedItem("project");
  let editingTaskId = null;
  let projectOption;

  function reset() {
    editingTaskId = null;
    projectOption?.remove();
    projectOption = undefined;
    taskForm.reset();
    heading.textContent = "Add New Task";
    submitButton.textContent = "+ Add Task";
    cancelButton.hidden = true;
  }

  cancelButton.addEventListener("click", () => {
    reset();
    titleInput.focus();
  });

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(taskForm);
    submitTaskHandler(
      {
        title: formData.get("title").trim(),
        dueDate: formData.get("due-date") || null,
        priority: formData.get("priority"),
        project: formData.get("project") || null,
      },
      editingTaskId,
    );
    reset();
  });

  return {
    get editingTaskId() {
      return editingTaskId;
    },
    edit(task) {
      reset();
      editingTaskId = task.id;
      titleInput.value = task.title;
      dateInput.value = task.dueDate ?? "";
      prioritySelect.value = task.priority.toLowerCase();
      if (task.project) {
        projectOption = new Option(task.project, task.project);
        projectSelect.add(projectOption);
        projectSelect.value = task.project;
      }
      heading.textContent = "Edit Task";
      submitButton.textContent = "Save Changes";
      cancelButton.hidden = false;
      titleInput.focus();
    },
    reset,
  };
};

export default createTaskForm;
