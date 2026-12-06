 const form = document.getElementById("feedbackForm");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const rating = document.getElementById("rating").value;

        if (rating === "") {
            alert("Please select a rating!");
            return;
        }

        const ratingNames = {
            "5": "Excellent",
            "4": "Very Good",
            "3": "Good",
            "2": "Fair",
            "1": "Poor"
        };

        const stars = "⭐".repeat(Number(rating));

        const result = document.getElementById("ratingResult");

        result.innerHTML = `
            <h3>Thank You for Your Feedback!</h3>
            <p>Your Rating: ${stars}</p>
            <p>Experience: ${ratingNames[rating]}</p>
        `;

        form.reset();
    });

// Add a new task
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


document.addEventListener("DOMContentLoaded", function () {
    const journalEntries = document.getElementById("journal-entries");
    const journalForm = document.getElementById("journal-form");
    const commentsInput = document.getElementById("comments");

    // Check that required HTML elements exist
    if (!journalEntries || !journalForm || !commentsInput) {
        console.error("Journal elements could not be found.");
        return;
    }

    // Load saved journal entries
    function loadJournalEntries() {
        const savedEntries = localStorage.getItem("journalEntries");

        if (!savedEntries) return;

        try {
            const entries = JSON.parse(savedEntries);

            entries.forEach(function (comment) {
                addJournalEntry(comment);
            });
        } catch (error) {
            console.error("Error loading journal entries:", error);
        }
    }

    // Save journal entries
    function saveJournalEntries() {
        const entries = Array.from(
            journalEntries.querySelectorAll(".journal-entry p")
        ).map(function (paragraph) {
            return paragraph.textContent;
        });

        localStorage.setItem("journalEntries", JSON.stringify(entries));
    }

    // Create a journal entry
    function addJournalEntry(comment) {
        const entry = document.createElement("div");
        entry.classList.add("journal-entry");

        const paragraph = document.createElement("p");
        paragraph.textContent = comment;

        entry.appendChild(paragraph);
        journalEntries.appendChild(entry);
    }

    // Load entries when the page opens
    loadJournalEntries();

    // Handle journal form submission
    journalForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const comments = commentsInput.value.trim();

        if (comments === "") {
            alert("Please write something before saving!");
            return;
        }

        // Add and save the new entry
        addJournalEntry(comments);
        saveJournalEntries();

        alert("Journal entry saved successfully!");

        journalForm.reset();
    });
});