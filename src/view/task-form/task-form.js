import "./task-form.css";

const main = document.querySelector("main");

const createTaskForm = (addTaskHandler) => {
  const taskForm = document.createElement("form");

  taskForm.className = "task-form";

  taskForm.innerHTML = `   
  <p> Add New Task</p>
        <div class="field-container">

        <div class="form-field  title-field">
          <input type="text" placeholder="What needs to be done?" name="title" id="title" required minlength="3" />
        </div>
        <div class="form-field   ">
          <input type="date" name="due-date" id="due-date" />
        </div>
        <div class="form-field">
          <select name="priority" id="priority">
            <option value="">Select priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div class="form-field">
          <select name="project" id="project">
            <option value="no-project">No project</option>
          </select>
        </div>
        <button type="submit">Add Task</button>
      </div>
      `;

  main.appendChild(taskForm);
};

export default createTaskForm;
