function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = taskText;
    span.className = "task-text";

    checkbox.addEventListener("change", function() {
        li.classList.toggle("completed", checkbox.checked);
    });

    const span = document.createElement("span");
    span.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";

    deleteButton.onclick = function() {
        li.remove();
        updateCounter();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);
    document.getElementById("tasklist").appendChild(li);
    input.value = "";
    input.focus();
}
    document.getElementById("progress").textContent = "Completed: " + completed + "/" + tasks.length;


document.getElementById("taskInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});