const todo = document.querySelector("#todo");
const ongoing = document.querySelector("#ongoing");
const done = document.querySelector("#done");
const toggleBtn = document.querySelector("#toggle_btn");
const overlay = document.querySelector("#overlay");
const addTaskBtn = document.querySelector("#add_task");
const deleteTaskBtns = document.querySelectorAll(".task__delete");
const tasksColumns = document.querySelectorAll(".tasks__column");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let draggedElement = null;

function renderTasksToEachColumn(col) {
  col.innerHTML = "";
  for (let task of tasks) {
    if (task.status === col.id) {
      const div = document.createElement("div");
      div.classList.add("task");
      div.setAttribute("draggable", "true");
      div.innerHTML = `
    <h4 class="task__title">${task.title}</h4>
    <p class="task__description">${task.description}</p>
    <div class="task__actions">
        <button class="task__delete" id="${task.id}">Delete</button>
    </div>
    `;
      col.appendChild(div);
    }
  }
}

function renderTasks() {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  renderTasksToEachColumn(todo);
  renderTasksToEachColumn(ongoing);
  renderTasksToEachColumn(done);
}

function renderTasksCount() {
  document.querySelector("#todo_counter").innerText = todo.children.length;
  document.querySelector("#ongoing_counter").innerText =
    ongoing.children.length;
  document.querySelector("#done_counter").innerText = done.children.length;
}
renderTasks();
renderTasksCount();

tasksColumns.forEach((col) => {
  col.addEventListener("dragenter", (e) => {
    e.preventDefault();
    col.classList.add("drag__over");
  });
  col.addEventListener("dragleave", (e) => {
    col.classList.remove("drag__over");
  });
  col.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  col.addEventListener("drop", (e) => {
    const draggedTaskTitle = draggedElement.children[0].innerText;
    const draggedTaskDescription = draggedElement.children[1].innerText;
    const draggedTaskId = draggedElement.children[2].children[0].id;

    tasks = tasks.map((task) =>
      task.id == draggedTaskId
        ? { ...task, status: col.childNodes[3].id }
        : task
    );
    localStorage.setItem("tasks", JSON.stringify(tasks));

    col.classList.remove("drag__over");
    renderTasks();
    renderTasksCount();
  });
});

// toggle overlay
toggleBtn.addEventListener("click", (e) => {
  overlay.classList.add("toggle");
});
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.classList.remove("toggle");
  }
});

// Add Task
addTaskBtn.addEventListener("click", (e) => {
  const taskTitle = document.querySelector("#title");
  const taskDescription = document.querySelector("#description");
  tasks.push({
    id: Date.now(),
    title: taskTitle.value,
    description: taskDescription.value,
    status: "todo",
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskTitle.value = "";
  taskDescription.value = "";
  overlay.classList.remove("toggle");
  renderTasks();
  renderTasksCount();
});

// Delete Task
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("task__delete")) {
    const id = e.target.id;

    tasks = tasks.filter((task) => task.id != id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    renderTasksCount();
  }
});

document.addEventListener("dragstart", (e) => {
  if (e.target.classList.contains("task")) {
    draggedElement = e.target;
  }
});
