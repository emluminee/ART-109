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