export default class SidebarView {
  constructor() {
    this.mobileViewport = window.matchMedia("(max-width: 767px)");
    this.toggleButton = document.querySelector(".sidebar-toggle");
    this.sidebar = document.querySelector("#sidebar");
    this.main = document.querySelector("main");
    this.taskFilterLinks = [...document.querySelectorAll("[data-task-filter]")];
    this.addButton = document.querySelector(".add-project");
    this.form = document.querySelector(".project-form");
    this.nameInput = this.form.elements.namedItem("name");
    this.status = document.querySelector(".project-status");
    this.list = document.querySelector(".project-list");

    this.toggleButton.addEventListener("click", () => {
      const isOpen = this.toggleButton.getAttribute("aria-expanded") === "true";
      this.toggleButton.setAttribute("data-interacted", "");
      this.setMobileSidebarOpen(!isOpen);
    });
    const backdrop = document.querySelector(".sidebar-backdrop");
    backdrop.addEventListener("click", () => this.closeMobileSidebar());
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") this.closeMobileSidebar();
    });
    this.mobileViewport.addEventListener("change", () => {
      const focusWasInSidebar = this.sidebar.contains(document.activeElement);
      this.setMobileSidebarOpen(false);
      if (this.mobileViewport.matches && focusWasInSidebar) {
        this.toggleButton.focus();
      }
    });
    this.setMobileSidebarOpen(false);
  }

  setMobileSidebarOpen(isOpen) {
    const isMobile = this.mobileViewport.matches;
    this.toggleButton.setAttribute("aria-expanded", String(isMobile && isOpen));
    this.sidebar.inert = isMobile && !isOpen;
    this.main.inert = isMobile && isOpen;
  }

  closeMobileSidebar() {
    const isOpen = this.toggleButton.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      this.setMobileSidebarOpen(false);
      this.toggleButton.focus();
    }
  }

  bindTaskFilters(selectFilter) {
    for (const link of this.taskFilterLinks) {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        selectFilter(link.dataset.taskFilter);
        this.closeMobileSidebar();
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
        select.addEventListener("click", () => {
          this.handlers.select(project.id);
          this.closeMobileSidebar();
        });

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
