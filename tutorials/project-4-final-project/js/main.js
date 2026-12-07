// Load saved tasks when the page opens
document.addEventListener("DOMContentLoaded", function () {
    loadTasks();
    loadJournalEntries();
    loadFeedbackEntries();

    const taskInput = document.getElementById("taskInput");

    // Add task when Enter is pressed
    if (taskInput) {
        taskInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                addTask();
            }
        });
    }
});


// Add a new task
function addTask() {
    const input = document.getElementById("taskInput");
    const taskList = document.getElementById("tasklist");

    if (!input || !taskList) return;

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        text: taskText,
        completed: false
    };

    const tasks = getSavedTasks();
    tasks.push(task);

    saveTasks(tasks);
    displayTask(task);

    input.value = "";
    input.focus();

    updateCounter();
}


// Get saved tasks
function getSavedTasks() {
    try {
        return JSON.parse(localStorage.getItem("cozyTasks")) || [];
    } catch (error) {
        return [];
    }
}


// Save tasks
function saveTasks(tasks) {
    localStorage.setItem("cozyTasks", JSON.stringify(tasks));
}


// Display a task
function displayTask(task) {
    const taskList = document.getElementById("tasklist");

    if (!taskList) return;

    const li = document.createElement("li");
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task as completed");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.className = "task-text";

    li.classList.toggle("completed", task.completed);

    // Update task completion
    checkbox.addEventListener("change", function () {
        const tasks = getSavedTasks();
        const savedTask = tasks.find(item => item.id === task.id);

        if (savedTask) {
            savedTask.completed = checkbox.checked;
            saveTasks(tasks);
        }

        li.classList.toggle("completed", checkbox.checked);
        updateCounter();
    });

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.className = "delete-button";

    deleteButton.addEventListener("click", function () {
        const updatedTasks = getSavedTasks().filter(
            item => item.id !== task.id
        );

        saveTasks(updatedTasks);
        li.remove();
        updateCounter();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
}


// Load saved tasks
function loadTasks() {
    const taskList = document.getElementById("tasklist");

    if (!taskList) return;

    taskList.innerHTML = "";

    const tasks = getSavedTasks();

    tasks.forEach(task => displayTask(task));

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

// Add a journal entry
function addjournal() {
    const comments = document.getElementById("comments");

    if (!comments) return;

    const entryText = comments.value.trim();

    if (entryText === "") {
        alert("Please write something before adding your entry!");
        return;
    }

    const entry = {
        text: entryText,
        date: new Date().toLocaleString()
    };

    const entries = getSavedJournalEntries();
    entries.unshift(entry);

    localStorage.setItem("cozyJournal", JSON.stringify(entries));

    displayJournalEntry(entry);

    comments.value = "";
}


// Get saved journal entries
function getSavedJournalEntries() {
    try {
        return JSON.parse(localStorage.getItem("cozyJournal")) || [];
    } catch (error) {
        return [];
    }
}


// Display a journal entry
function displayJournalEntry(entry) {
    const journalEntries = document.getElementById("journal-entries");

    if (!journalEntries) return;

    const entryDiv = document.createElement("div");
    entryDiv.classList.add("journal-entry");

    const paragraph = document.createElement("p");
    paragraph.textContent = entry.text;

    const date = document.createElement("small");
    date.textContent = entry.date;

    entryDiv.appendChild(paragraph);
    entryDiv.appendChild(date);

    journalEntries.appendChild(entryDiv);
}


// Load saved journal entries
function loadJournalEntries() {
    const journalEntries = document.getElementById("journal-entries");

    if (!journalEntries) return;

    journalEntries.innerHTML = "";

    const entries = getSavedJournalEntries();

    entries.forEach(entry => displayJournalEntry(entry));
}

// Add feedback
function addFeedback() {
    const comments = document.getElementById("feedback-comments");

    if (!comments) return;

    const feedbackText = comments.value.trim();

    if (feedbackText === "") {
        alert("Please enter your feedback first!");
        return;
    }

    const feedback = {
        text: feedbackText,
        date: new Date().toLocaleString()
    };

    const feedbackEntries = getSavedFeedbackEntries();
    feedbackEntries.unshift(feedback);

    localStorage.setItem(
        "cozyFeedback",
        JSON.stringify(feedbackEntries)
    );

    displayFeedback(feedback);

    comments.value = "";

    alert("Thank you for your feedback!");
}


// Get saved feedback
function getSavedFeedbackEntries() {
    try {
        return JSON.parse(localStorage.getItem("cozyFeedback")) || [];
    } catch (error) {
        return [];
    }
}


// Display feedback
function displayFeedback(feedback) {
    const feedbackEntries = document.getElementById("feedback-entries");

    if (!feedbackEntries) return;

    const feedbackDiv = document.createElement("div");
    feedbackDiv.classList.add("feedback-entry");

    const paragraph = document.createElement("p");
    paragraph.textContent = feedback.text;

    const date = document.createElement("small");
    date.textContent = feedback.date;

    feedbackDiv.appendChild(paragraph);
    feedbackDiv.appendChild(date);

    feedbackEntries.appendChild(feedbackDiv);
}


// Load saved feedback
function loadFeedbackEntries() {
    const feedbackEntries = document.getElementById("feedback-entries");

    if (!feedbackEntries) return;

    feedbackEntries.innerHTML = "";

    const entries = getSavedFeedbackEntries();

    entries.forEach(entry => displayFeedback(entry));
}