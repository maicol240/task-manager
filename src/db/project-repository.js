export default class ProjectRepository {
  #projects;
  constructor() {
    this.#projects = JSON.parse(localStorage.getItem("projects")) || [];
  }

  #save() {
    localStorage.setItem("projects", JSON.stringify(this.#projects));
  }

  getAllProjects() {
    return [...this.#projects];
  }

  addProject(project) {
    const newProject = { ...project, id: crypto.randomUUID() };
    this.#projects.push(newProject);

    this.#save();
    return { ...newProject };
  }

  deleteProject(projectId) {
    this.#projects = this.#projects.filter(
      (project) => project.id != projectId,
    );

    this.#save();
  }
}
