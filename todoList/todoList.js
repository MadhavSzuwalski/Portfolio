document
  .getElementById("todoForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    let task = document.getElementById("todoInput").value;
    addTask(task);
  });

let tasks = [];
let JSONstring;
let editingTask = null;

load();
function load() {
  if (localStorage.getItem("storageTasks") !== null) {
    tasks = JSON.parse(localStorage.getItem("storageTasks"));
    displayTasks("load");
  }
}

function addTask(e) {
  if (e === "") {
    document.getElementById("todoLabel").classList.add("todoLabel");
    setTimeout(() => {
      document.getElementById("todoLabel").classList.remove("todoLabel");
    }, 200);
  } else if (editingTask) {
    tasks[editingTask].e = document.getElementById("todoInput").value;
    JSONstring = JSON.stringify(tasks);
    localStorage.setItem("storageTasks", JSONstring);
    editingTask = null;
    document.getElementById("submitBtn").innerText = "Add a task";
    displayTasks();
  } else {
    tasks.push({ e, state: false });
    JSONstring = JSON.stringify(tasks);
    localStorage.setItem("storageTasks", JSONstring);
    displayTasks();
  }
}
function removeTask(e) {
  tasks.splice(e, 1);
  JSONstring = JSON.stringify(tasks);
  localStorage.setItem("storageTasks", JSONstring);
  displayTasks();
}

function displayTasks(a) {
  document.getElementById("tasks").innerHTML = "";
  tasks.forEach((element, index) => {
    const li = document.createElement("li");
    if (!element.state) {
      li.innerHTML =
        "<input type='checkbox' onclick='taskComplete(" +
        index +
        ")'><div>" +
        element.e +
        "</div><button onclick=editTask(" +
        index +
        ") class='editBtn'></button><button onclick=removeTask(" +
        index +
        ") class='removeBtn'></button>";
      document.getElementById("tasks").appendChild(li);
    } else {
      li.innerHTML =
        "<input type='checkbox' checked onclick='taskComplete(" +
        index +
        ")'><div STYLE='text-decoration: line-through; text-decoration-thickness: 3px'>" +
        element.e +
        "</div><button onclick=editTask(" +
        index +
        ") class='editBtn'></button><button onclick=removeTask(" +
        index +
        ") class='removeBtn'></button>";
      document.getElementById("tasks").appendChild(li);
    }
  });
  todoInput.value = "";
  if (a != "load") {
    applyLanguage();
  }
}
function taskComplete(e) {
  tasks[e].state = !tasks[e].state;
  JSONstring = JSON.stringify(tasks);
  localStorage.setItem("storageTasks", JSONstring);
  displayTasks();
}
function editTask(e) {
  if (settings.language == "en") {
    document.getElementById("submitBtn").innerText = "Submit";
  } else if (settings.language == "pl") {
    document.getElementById("submitBtn").innerText = "Zatwierdź";
  }
  todoInput.value = tasks[e].e;
  document.getElementById("todoInput").focus();
  editingTask = JSON.stringify(e);
}
