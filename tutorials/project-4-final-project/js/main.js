function addTask() {
    const input = document.getElementById("taskInput");
    const taskList = document.getElementById("tasklist");

    if (!input || !taskList) return;

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;
    span.className = "task-text";

    // Mark task as completed
    checkbox.addEventListener("change", function () {
        li.classList.toggle("completed", checkbox.checked);
        updateCounter();
    });

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";

    deleteButton.addEventListener("click", function () {
        li.remove();
        updateCounter();
    });

    // Add elements
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    // Clear input
    input.value = "";
    input.focus();

    updateCounter();
}


// Update completed task counter
function updateCounter() {
    const taskList = document.getElementById("tasklist");
    const progress = document.getElementById("progress");

    if (!taskList || !progress) return;

    const tasks = taskList.querySelectorAll("li");
    const completed = taskList.querySelectorAll(
        "input[type='checkbox']:checked"
    );

    progress.textContent =
        "Completed: " + completed.length + "/" + tasks.length;
}


// Add task when Enter is pressed
const taskInput = document.getElementById("taskInput");

if (taskInput) {
    taskInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            addTask();
        }
    });
}

function addjournal() {
    const comments = document.getElementById("comments");
    const journalEntries = document.getElementById("journal-entries");

    if (!comments || !journalEntries) return;

    const entryText = comments.value.trim();

    if (entryText === "") {
        alert("Please write something before adding your entry!");
        return;
    }

    // Create journal entry
    const entry = document.createElement("div");
    entry.classList.add("journal-entry");

    // Create paragraph
    const paragraph = document.createElement("p");
    paragraph.textContent = entryText;

    // Create date
    const date = document.createElement("small");
    date.textContent = new Date().toLocaleString();

    // Add content
    entry.appendChild(paragraph);
    entry.appendChild(date);

    // Display entry
    journalEntries.prepend(entry);

    // Clear textarea
    comments.value = "";
}

function addFeedback() {
    const comments = document.getElementById("feedback-comments");
    const feedbackEntries = document.getElementById("feedback-entries");

    if (!comments || !feedbackEntries) return;

    const feedbackText = comments.value.trim();

    if (feedbackText === "") {
        alert("Please enter your feedback first!");
        return;
    }

    // Create feedback container
    const feedback = document.createElement("div");
    feedback.classList.add("feedback-entry");

    // Create feedback text
    const paragraph = document.createElement("p");
    paragraph.textContent = feedbackText;

    // Create date
    const date = document.createElement("small");
    date.textContent = new Date().toLocaleString();

    // Add content
    feedback.appendChild(paragraph);
    feedback.appendChild(date);

    // Display feedback
    feedbackEntries.prepend(feedback);

    // Clear textarea
    comments.value = "";

    alert("Thank you for your feedback!");
}