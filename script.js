/*
function addTask() {
    const inputField = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    tasktext = inputField.value.trim()
    if(!tasktext) {
        taskList;
        alert('Please enter task list');
        return;
    }
    
    const li = document.createElement('li');
    li.textContent = tasktext;
    taskList.appendChild(li);
    inputField.value = ''
    li.innerHTML = `<li><button id="remove">Remove</button></li>`;
}



document.getElementById('add-task-btn').addEventListener('click', addTask);
*/
 //document.addEventListener('DOMContentLoaded')
 
 /*
function addTask() {
    const inputField = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    const tasktext = inputField.value.trim();

    if (!tasktext) {
        alert('Please enter a task');
        return;
    }

    const li = document.createElement('li');
    li.textContent = tasktext;

    // Create remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = "Remove";

    // Remove task when clicked
    removeBtn.onclick = function () {
        li.remove();
    };

     li.appendChild(removeBtn);
    taskList.appendChild(li);

     inputField.value = '';
}

document.getElementById('add-task-btn').addEventListener('click', addTask);
*/


/*
function addTask() {
const inputField = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const taskText = inputField.value.trim();
if (!taskText) {
    alert('Please enter your task');
    return;
}
const li = document.createElement('li');
li.textContent = taskText;
taskList.appendChild(li)
const removebutton = document.createElement('button');
removebutton.textContent = 'Remove';
li.appendChild(removebutton);

removebutton.onclick = function () {
    li.remove();
}

}
document.getElementById('add-task-btn').addEventListener('click', addTask);
*/


// function addTask() {
//        const inputField = document.getElementById('task-input');
//        const taskList = document.getElementById('task-list');
//        const listText = inputField.value.trim();
//        if (!listText) {
//         alert('You must enter a task');
//         return;
//        }
//        const li = document.createElement('li');
//        li.textContent = listText;
//        taskList.appendChild(li);
    
//         const button1 = document.createElement('button');
//         button1.textContent = 'Remove';
//         li.appendChild(button1);
//         button1.onclick = function () {
//             li.remove()
//         }
// }

// document.getElementById('add-task-btn').addEventListener('click', addTask);

/*
function addTask() {
    const inputField = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const taskText = inputField.value.trim();
    if (!taskText) {
        alert('Please add a task list');
        return;
    }
    const li = document.createElement('li');
    li.textContent = taskText;
    taskList.appendChild(li);
    li.style.color = '#007bff';
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove'
    li.appendChild(removeButton);
    removeButton.onclick = function () {
        li.remove()
    }
}

document.getElementById('add-task-btn').addEventListener('click', addTask);
*/





/*
document.addEventListener("DOMContentLoaded", function() {

    // Select DOM elements
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Function to add a task
    function addTask() {

        // Get input value and remove extra spaces
        const taskText = taskInput.value.trim();

        // Check if input is empty
        if (taskText === "") {
            alert("Please enter a task");
            return;
        }

        // Create list item
        const li = document.createElement("li");
        li.textContent = taskText;
        li.style.color = '#007bff'

        // Create remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";

        // Remove task when button is clicked
        removeButton.onclick = function() {
            taskList.removeChild(li);
        };

        // Add button to list item
        li.appendChild(removeButton);

        // Add list item to task list
        taskList.appendChild(li);

        // Clear input
        taskInput.value = "";
    }

    // Add task when button is clicked
    addButton.addEventListener("click", addTask);

    // Add task when Enter key is pressed
    taskInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            addTask();
        }
    });

});
*/

/*
document.addEventListener("DOMContentLoaded", function () {

    // Select DOM elements
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Function to add a task
    function addTask() {

        // Get input value and remove extra spaces
        const taskText = taskInput.value.trim();

        // Check if input is empty
        if (taskText === "") {
            alert("Please enter a task");
            return;
        }

        // Create list item
        const li = document.createElement("li");
        li.textContent = taskText;

        // Create remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";

        // Remove task when button is clicked
        removeButton.onclick = function () {
            li.remove();
        };

        // Append button to list item
        li.appendChild(removeButton);

        // Append list item to task list
        taskList.appendChild(li);

        // Clear input field
        taskInput.value = "";
    }

    // Add task when button is clicked
    addButton.addEventListener("click", addTask);

    // Add task when Enter key is pressed
    taskInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });


});
*/

/*
document.addEventListener('DOMContentLoaded', function () {
    const inputField = document.getElementById('task-input');
    const addButton = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    function addTask() {
        const textInput = inputField.value.trim();
        if (!textInput) {
            alert('Please enter new task');
            return;
        }
     const li = document.createElement('li');
     taskList.appendChild(li);
     li.textContent = textInput;
     const removeButton = document.createElement('button');
     removeButton.textContent = 'Remove';
     removeButton.className = 'remove-btn'
     li.appendChild(removeButton);
     li.style.color = '#007bff'

     const saveButton = document.createElement('button');
     saveButton.textContent = 'Save task';
     li.appendChild(saveButton);
     

     removeButton.onclick = function () {
        li.remove()
     }
     

    }
    
    
    addButton.addEventListener('click', addTask);
})
*/



document.addEventListener("DOMContentLoaded", function () {

    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Load tasks from Local Storage when page loads
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        storedTasks.forEach(taskText => addTask(taskText, false));
    }

    // Function to add task
    function addTask(taskText = taskInput.value.trim(), save = true) {

        if (taskText === "") {
            alert("Please enter a task");
            return;
        }

        // Create list item
        const li = document.createElement("li");
        li.textContent = taskText;

        // Create remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";

        // Remove task
        removeButton.onclick = function () {
            taskList.removeChild(li);

            // Update Local Storage
            let storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
            storedTasks = storedTasks.filter(task => task !== taskText);
            localStorage.setItem("tasks", JSON.stringify(storedTasks));
        };

        // Append elements
        li.appendChild(removeButton);
        taskList.appendChild(li);

        // Save to Local Storage
        if (save) {
            const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
            storedTasks.push(taskText);
            localStorage.setItem("tasks", JSON.stringify(storedTasks));
        }

        // Clear input
        taskInput.value = "";
    }

    // Add task when button clicked
    addButton.addEventListener("click", function () {
        addTask();
    });

    // Add task when Enter key pressed
    taskInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });

    // Load tasks on page load
    loadTasks();

});

