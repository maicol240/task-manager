import "./task-form.css";

const createTaskForm = (addTaskHandler) => {
  const taskForm = document.querySelector(".task-form");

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
            <option value="no-project">No project</option>
          </select>
        </div>
        <button type="submit">+ Add Task</button>
      </div>
    </div>
  `;

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(taskForm);
    const project = formData.get("project");

    addTaskHandler({
      title: formData.get("title").trim(),
      dueDate: formData.get("due-date") || null,
      priority: formData.get("priority"),
      project: project === "no-project" ? null : project,
    });

    taskForm.reset();
  });
};

export default createTaskForm;
