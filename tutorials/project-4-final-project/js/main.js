// console.log("main script loaded");

// Select HTML elements
const taskList = document.getElementById("tasklist");

function addTask() {
    const task = document.createElement("div");
    task.className = "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
   
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Type your task here...";

    checkbox.addEventListener("change", function() {
    if (checkbox.checked) {
        input.classList.add("completed");
    } else {
        input.classList.remove("completed");
    }
});

input.addEventListener("input", updateProgress);

task.appendChild(checkbox);
task.appendChild(input);
taskList.appendChild(task);

updateProgress();
}

function updateProgress() {
   
    const tasks = document.querySelectorAll(".task");
    let total = 0;
    let completed = 0;

    tasks.forEach(task => {
        const input = task.querySelector("input[type='text']");
        const checkbox = task.querySelector("input[type='checkbox']");
if (input.value.trim() !== "") {
    total++;
    if (checkbox.checked) {
        completed++;
    }
    });