import "./task-form.css";

const main = document.querySelector("main");

const createTaskForm = (addTaskHandler) => {
  const taskForm = document.createElement("form");

  taskForm.className = "task-form";

  taskForm.innerHTML = `   
  <p> Add New Task</p>
        <div class="form-field">
          <label for="title">Title * </label
          ><input type="text" name="title" id="title" required minlength="3" />
        </div>
        <div class="form-field">
          <label for="description">Description</label>

          <textarea
            id="description"
            name="description"
            placeholder="Add some details..."
            rows="4"
          ></textarea>
        </div>
        <div class="form-field">
          <label for="dueDate">Due date</label
          ><input type="date" name="due-date" id="due-date" />
        </div>
        <div class="form-field">
          <label for="priority">Priority</label
          ><select name="priority" id="priority">
            <option value="">Select priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div class="form-field">
          <label for="project">Project</label>
          <select name="project" id="project">
            <option value="no-project">No project</option>
          </select>
        </div>
        <button type="submit">Submit</button>
      `;

  main.appendChild(taskForm);
};

export default createTaskForm;
