function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        return;
    }

    const li = document.createElement("li");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;
    span.className = "task-text";

    // Mark task as completed
    checkbox.addEventListener("change", function() {
        li.classList.toggle("completed", checkbox.checked);
        updateCounter();
    });

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";

    deleteButton.onclick = function() {
        li.remove();
        updateCounter();
    };

    // Add elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    // Add task to task list
    document.getElementById("tasklist").appendChild(li);

    input.value = "";
    input.focus();

    updateCounter();
}

// Update completed task counter
function updateCounter() {
    const tasks = document.querySelectorAll("#tasklist li");
    const completed = document.querySelectorAll(
        "#tasklist li input[type='checkbox']:checked"
    );

    document.getElementById("progress").textContent =
        "Completed: " + completed.length + "/" + tasks.length;
}

// Add task when Enter is pressed
document.getElementById("taskInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addTask();
    }
});


function addjournal() {
    // Get the journal textarea
    const comments = document.getElementById("comments");

    // Get the journal entries container
    const journalEntries = document.getElementById("journal-entries");

    // Get the text entered by the user
    const entryText = comments.value.trim();

    // Check if the textarea is empty
    if (entryText === "") {
        alert("Please write something before adding your entry!");
        return;
    }

    // Create a new journal entry
    const entry = document.createElement("div");
    entry.classList.add("journal-entry");

    // Create paragraph for the journal text
    const paragraph = document.createElement("p");
    paragraph.textContent = entryText;

    // Create date and time
    const date = document.createElement("small");
    date.textContent = new Date().toLocaleString();

    // Add text and date to the entry
    entry.appendChild(paragraph);
    entry.appendChild(date);

    // Display entry on the page
    journalEntries.prepend(entry);

    // Clear the textarea
    comments.value = "";
}


function addFeedback() {

    const comments = document.getElementById("comments");
    const feedbackEntries = document.getElementById("feedback-entries");

    const feedbackText = comments.value.trim();

    // Check if feedback is empty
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

    // Create date and time
    const date = document.createElement("small");
    date.textContent = new Date().toLocaleString();

    // Add feedback and date
    feedback.appendChild(paragraph);
    feedback.appendChild(date);

    // Display feedback
    feedbackEntries.prepend(feedback);

    // Clear textarea
    comments.value = "";

    alert("Thank you for your feedback!");
}