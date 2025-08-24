function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();
    
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
    
    let li = document.createElement("li");
    li.textContent = taskText;
    
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function() {
        li.remove();
    };
    
    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
}
document.getElementById("addTask").addEventListener("click", addTask);
document.getElementById("fetchTasks").addEventListener("click", fetchTasks);

function fetchTasks() {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5") 
        .then(response => response.json())
        .then(tasks => {
            tasks.forEach(task => {
                let li = document.createElement("li");
                li.textContent = task.title;

                
                if (task.completed) {
                    li.style.textDecoration = "line-through";
                }

                // Delete button
                let deleteBtn = document.createElement("button");
                deleteBtn.textContent = "❌";
                deleteBtn.onclick = function() {
                    li.remove();
                };

                li.appendChild(deleteBtn);
                document.getElementById("taskList").appendChild(li);
            });
        })
        .catch(error => {
            console.error("Error fetching tasks:", error);
            alert("Failed to fetch tasks!");
        });
    }
