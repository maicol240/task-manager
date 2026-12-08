const PROJECT_COLORS = ["blue", "amber", "teal", "rose", "violet", "lime"];

function pickProjectColor(usedColors) {
  const unusedColors = PROJECT_COLORS.filter((color) => !usedColors.has(color));
  const palette = unusedColors.length ? unusedColors : PROJECT_COLORS;
  return palette[Math.floor(Math.random() * palette.length)];
}

export default class ProjectRepository {
  #projects;
  constructor() {
    this.#projects = JSON.parse(localStorage.getItem("projects")) || [];
    if (this.#projects.some(({ color }) => !PROJECT_COLORS.includes(color))) {
      const usedColors = new Set(this.#projects.map(({ color }) => color));
      const projects = this.#projects.map((project) => {
        if (PROJECT_COLORS.includes(project.color)) return project;

        const color = pickProjectColor(usedColors);
        usedColors.add(color);
        return { ...project, color };
      });
      this.replaceProjects(projects);
    }
  }

  replaceProjects(projects) {
    localStorage.setItem("projects", JSON.stringify(projects));
    this.#projects = projects;
  }

  getAllProjects() {
    return [...this.#projects];
  }

  addProject(project) {
    const usedColors = new Set(this.#projects.map(({ color }) => color));
    const newProject = {
      ...project,
      id: crypto.randomUUID(),
      color: pickProjectColor(usedColors),
    };
    this.replaceProjects([...this.#projects, newProject]);
    return { ...newProject };
  }

  deleteProject(projectId) {
    this.replaceProjects(
      this.#projects.filter((project) => project.id !== projectId),
    );
  }
}
