const apiUrl = "https://3rg9on8zxk.execute-api.us-east-1.amazonaws.com/Prod/tasks";

//Function to add a new task
function addTask() {
    const taskInput = document.getElementById('new-task');
    const taskText = taskInput.value.trim();

    if (taskText) {
        const taskId = prompt("Enter task ID:");
        if (taskId === null) {
			taskInput.value = '';
            return; 
        }

        checkIfTaskIdExists(taskId).then(exists => {
            if (exists) {
                alert("Task ID already exists. Please enter a different Task ID.");
            } else {
                const taskDescription = prompt("Enter task description:");
                if (taskDescription === null) {
					taskInput.value = '';
                    return; 
                }

                const taskStatus = prompt("Enter task status:");
                if (taskStatus === null) {
					taskInput.value = '';
                    return; 
                }
                const taskData = {
                    TaskID: taskId,
                    TaskName: taskText,
                    TaskDescription: taskDescription,
                    TaskStatus: taskStatus
                };

                fetch(apiUrl, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(taskData)
                })
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    console.log("Task added successfully:", data);
                    taskInput.value = '';
                    getAllTasks();
                    displayConfirmationMessage();
                })
                .catch(error => {
                    console.error("Error adding task:", error);
                    alert("Failed to add task. Please try again.");
                });
            }
        }).catch(error => {
            console.error("Error checking task ID:", error);
            alert("Failed to check task ID. Please try again.");
        });
    }
}

// Function to check if TaskID exists
function checkIfTaskIdExists(taskID) {
    return fetch(`${apiUrl}?TaskID=${taskID}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.body) {
            data = JSON.parse(data.body); 
        }
        console.log("Check TaskID Response:", data);
        return data && data.TaskID === taskID;
    })
    .catch(error => {
        console.error("Error checking task ID:", error);
        return false;
    });
}

// Function to display confirmation message
function displayConfirmationMessage() {
    const confirmationMessage = document.getElementById('confirmation-message');
    confirmationMessage.style.display = 'block';
    setTimeout(() => {
        confirmationMessage.style.display = 'none';
    }, 3000);
}

// Auto-load tasks on page load
window.addEventListener('DOMContentLoaded', () => {
    console.log('TaskFlow app loaded successfully!');
});

// Function to delete a task and remove it from the DOM
function deleteTask(taskID) {
    if (!confirm(`Are you sure you want to delete task ${taskID}?`)) {
        return;
    }
    
    fetch(`${apiUrl}?TaskID=${taskID}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(response => response.json())
    .then(data => {
        console.log("Task deleted successfully:", data);
        getAllTasks();
        alert(`Task ${taskID} deleted successfully!`);
    })
    .catch(error => {
        console.error("Error deleting task:", error);
        alert("Failed to delete task. Please try again.");
    });
}

// Function to remove a task element from the DOM
function removeTaskFromDOM(taskID) {
    const taskElement = document.querySelector(`[data-task-id='${taskID}']`);
    if (taskElement) {
        taskElement.remove();
    }
}

// Function to delete a task by ID
function deleteTaskById() {
    const taskIDInput = document.getElementById('delete-task-id');
    const taskID = taskIDInput.value.trim();

    if (taskID) {
        deleteTask(taskID);
        taskIDInput.value = '';
    } else {
        alert("Please enter a Task ID.");
    }
}

// Function to get all tasks from the database and display them in a table
function getAllTasks() {
    const cacheBuster = new Date().getTime();
    
    fetch(`${apiUrl}?TaskID=all&cb=${cacheBuster}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        return response.json();
    })
    .then(data => {
        if (data.body) {
            data = JSON.parse(data.body);
        }
        displayTasksInTable(data);
    })
    .catch(error => {
        console.error("Error fetching tasks:", error);
        alert("Failed to fetch tasks. Please try again.");
    });
}

// Function to display tasks in a table
function displayTasksInTable(tasks) {
    const tableBody = document.getElementById('task-table-body');
    tableBody.innerHTML = '';

    if (!tasks || tasks.length === 0) {
        tableBody.innerHTML = `
            <tr class="empty-state">
                <td colspan="5">
                    <i class="fas fa-inbox"></i>
                    <p>No tasks found. Add your first task to get started!</p>
                </td>
            </tr>
        `;
        return;
    }

    tasks.forEach(task => {
        const row = document.createElement('tr');
        row.setAttribute('data-task-id', task.TaskID);

        const cellId = document.createElement('td');
        cellId.textContent = task.TaskID;
        row.appendChild(cellId);

        const cellName = document.createElement('td');
        cellName.innerHTML = `<strong>${task.TaskName}</strong>`;
        row.appendChild(cellName);

        const cellDescription = document.createElement('td');
        cellDescription.textContent = task.TaskDescription;
        row.appendChild(cellDescription);

        const cellStatus = document.createElement('td');
        const statusClass = getStatusClass(task.TaskStatus);
        cellStatus.innerHTML = `<span class="status-badge ${statusClass}">${task.TaskStatus}</span>`;
        row.appendChild(cellStatus);

        const cellActions = document.createElement('td');
        cellActions.innerHTML = `
            <button class="btn btn-danger btn-action" onclick="deleteTask('${task.TaskID}')">
                <i class="fas fa-trash"></i> Delete
            </button>
        `;
        row.appendChild(cellActions);

        tableBody.appendChild(row);
    });
}

// Helper function to get status badge class
function getStatusClass(status) {
    const statusLower = status.toLowerCase();
    if (statusLower.includes('complete')) return 'status-completed';
    if (statusLower.includes('progress') || statusLower.includes('ongoing')) return 'status-in-progress';
    return 'status-pending';
}
