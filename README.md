# Just Do It

Just Do It is a browser-based task manager for organizing work by due date,
priority, and project. It uses vanilla JavaScript, HTML, CSS, and webpack.

## What you can do

- Add, edit, complete, reopen, and delete tasks.
- Use **My Tasks** to see everything, **Today** for open tasks due today,
  **Upcoming** for open tasks due after today, and **Completed** for finished
  tasks. Each view shows its own open and completed counts.
- Create up to three color-coded projects, assign tasks to them, and select a
  project in the sidebar to view its tasks. Deleting a project asks for
  confirmation and removes its assigned tasks.

Tasks and projects are saved in local storage for the current browser and site.

## Run locally

Use Node.js 24 and npm. From the repository directory, run:

```sh
npm ci
npm start
```

The development server opens the app in your browser.

## Development commands

| Command                | What it does                       |
| ---------------------- | ---------------------------------- |
| `npm run build`        | Builds the static site in `dist/`. |
| `npm run lint`         | Checks JavaScript with ESLint.     |
| `npm run format:check` | Checks formatting with Prettier.   |
