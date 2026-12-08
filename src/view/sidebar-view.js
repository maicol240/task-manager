export default class SidebarView {
  constructor() {
    this.taskFilterLinks = [...document.querySelectorAll("[data-task-filter]")];
    this.addButton = document.querySelector(".add-project");
    this.form = document.querySelector(".project-form");
    this.nameInput = this.form.elements.namedItem("name");
    this.status = document.querySelector(".project-status");
    this.list = document.querySelector(".project-list");
  }

  bindTaskFilters(selectFilter) {
    for (const link of this.taskFilterLinks) {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        selectFilter(link.dataset.taskFilter);
      });
    }
  }

  bindProjects(handlers) {
    this.handlers = handlers;
    this.addButton.addEventListener("click", () => {
      const open = this.form.hidden;
      this.form.hidden = !open;
      this.addButton.setAttribute("aria-expanded", String(open));
      this.status.textContent = "";
      if (open) this.nameInput.focus();
    });
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        this.handlers.add(this.nameInput.value);
        this.form.reset();
        this.form.hidden = true;
        this.addButton.setAttribute("aria-expanded", "false");
      } catch (error) {
        this.status.textContent = error.message;
        this.nameInput.focus();
      }
    });
  }

  renderTaskFilters(activeFilter) {
    let activeLink;
    for (const link of this.taskFilterLinks) {
      const isActive = link.dataset.taskFilter === activeFilter;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
        activeLink = link;
      } else {
        link.removeAttribute("aria-current");
      }
    }
    return activeLink?.textContent.trim();
  }

  renderProjects(projects, activeProjectId, hasSpace) {
    this.addButton.disabled = !hasSpace;
    this.status.textContent = hasSpace ? "" : "3-project limit reached.";
    this.list.replaceChildren(
      ...projects.map((project) => {
        const item = document.createElement("li");
        const select = document.createElement("button");
        select.type = "button";
        select.className = "project-link";
        select.dataset.projectColor = project.color;
        select.textContent = project.name;
        select.setAttribute(
          "aria-pressed",
          String(project.id === activeProjectId),
        );
        select.addEventListener("click", () =>
          this.handlers.select(project.id),
        );

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "delete-project";
        remove.textContent = "×";
        remove.setAttribute("aria-label", `Delete project ${project.name}`);
        remove.addEventListener("click", () => {
          const confirmed = window.confirm(
            `Are you sure you want to delete "${project.name}" and all its tasks?`,
          );
          if (!confirmed) return;

          try {
            this.handlers.remove(project.id);
          } catch (error) {
            this.status.textContent = error.message;
          }
        });
        item.append(select, remove);
        return item;
      }),
    );
  }

  focusCurrentView() {
    const activeView =
      this.list.querySelector('[aria-pressed="true"]') ??
      this.taskFilterLinks.find((link) => link.classList.contains("active"));
    activeView?.focus();
  }
}
