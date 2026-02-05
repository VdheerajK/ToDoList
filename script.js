function addTask() 
{
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');
    
    if (input.value.trim() === "") 
        {
        alert("Nee abba enter a task!");
        return;
    }

    // Create the list item
    const li = document.createElement('li');
    li.innerHTML = `
        <span onclick="toggleComplete(this)">${input.value}</span>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    list.appendChild(li);
    input.value = ""; // Clear input after adding
}

function toggleComplete(task) 
{
    task.classList.toggle('completed');
}

function deleteTask(button) 
{
    const li = button.parentElement;
    li.remove();
}