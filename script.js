const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all-btn");

let todos = [];

function renderTodos(filter = false) {
    todoList.innerHTML = "";

    let filteredTodos = todos;
    if (filter) {
        const today = new Date().toISOString().split("T")[0];
        filteredTodos = todos.filter(todo => todo.date === today);
    }

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `<tr><td colspan="4" style="text-align:center;">No task found</td></tr>`;
        return;
    }

    filteredTodos.forEach((todo, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${todo.task}</td>
            <td>${todo.date}</td>
            <td>${todo.completed ? "Done" : "Pending"}</td>
            <td>
                <button onclick="toggleStatus(${index})">✔</button>
                <button class="delete-btn" onclick="deleteTodo(${index})">Delete</button>
            </td>
        `;

        todoList.appendChild(row);
    });
}

function addTodo() {
    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (!task || !date) {
        alert("Please fill in both fields!");
        return;
    }

    todos.push({ task, date, completed: false });
    todoInput.value = "";
    dateInput.value = "";
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

function deleteAll() {
    todos = [];
    renderTodos();
}

function toggleStatus(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

document.getElementById("filter-btn").addEventListener("click", () => renderTodos(true));
addBtn.addEventListener("click", addTodo);
deleteAllBtn.addEventListener("click", deleteAll);

renderTodos();
