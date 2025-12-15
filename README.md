# Kanban Board

A simple and interactive Kanban Board built using HTML, CSS, and Vanilla JavaScript.
It helps users manage tasks visually across three stages: Todo, On Going, and Done, with support for drag-and-drop and local persistence.

---

## Features

- Add new tasks with title and description
- Delete tasks easily
- Drag & drop tasks between columns
- Persistent storage using localStorage
- Automatic task count per column
- Clean and minimal dark-themed UI
- No external libraries or frameworks used

---

## Tech Stack

- HTML5 – Structure
- CSS3 – Styling & layout
- JavaScript (ES6) – Logic & interactivity

---

## Project Structure

```bash
kanban-board/
│
├── index.html      # Main HTML structure
├── style.css       # Styling and layout
├── script.js       # Application logic
└── README.md       # Project documentation
```

---

## How It Works

### Adding a Task

- Click Add Task
- Enter task title and description
- Click Add
- Task appears in the Todo column

### Drag & Drop

- Drag any task card
- Drop it into another column
- Task status updates automatically

### Deleting a Task

- Click the Delete button on a task
- Task is removed from UI and storage

### Data Persistence

- All tasks are stored in localStorage
- Tasks remain even after page refresh

---

## How to Run the Project

- Clone or download the repository
- Open index.html in your browser
- Start managing your tasks
