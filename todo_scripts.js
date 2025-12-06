// Select elements from the DOM
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let searchInput = document.getElementById("searchInput");
let taskList = document.getElementById("taskList");

// Get tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ✅ Load tasks when page loads
window.onload = function () {
  displayTasks(tasks);
};

// ✅ Add Task
addBtn.addEventListener("click", function () {
  let text = taskInput.value.trim();

  // Validation for empty task
  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  // Create task object
  let newTask = {
    id: Date.now(),        // unique ID
    text: text,           // task text
    completed: false      // completion status
  };

  tasks.push(newTask);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";

  displayTasks(tasks);
});

// ✅ Display Tasks
function displayTasks(taskArray) {
  taskList.innerHTML = "";

  taskArray.forEach(function (task) {
    let li = document.createElement("li");

    li.textContent = task.text;
    if (task.completed) {
      li.classList.add("completed");
    }

    // Toggle completed status on click
    li.addEventListener("click", function () {
      toggleTask(task.id);
    });

    // Remove button
    let removeBtn = document.createElement("button");
    removeBtn.textContent = "Delete";
    removeBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      deleteTask(task.id);
    });

    li.appendChild(removeBtn);
    taskList.appendChild(li);
  });
}

// ✅ Toggle completion status
function toggleTask(id) {
  tasks = tasks.map(function (task) {
    if (task.id === id) {
      task.completed = !task.completed;
    }
    return task;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);
}

// ✅ Delete Task
function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);
}

// ✅ Real-time Search
searchInput.addEventListener("input", function () {
  let searchText = searchInput.value.toLowerCase();

  let filteredTasks = tasks.filter(function (task) {
    return task.text.toLowerCase().includes(searchText);
  });

  displayTasks(filteredTasks);
});
