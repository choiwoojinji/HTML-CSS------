const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const todoCount = document.getElementById('todoCount');
const clearDoneBtn = document.getElementById('clearDoneBtn');

let todos = [];
let nextId = 1;

function updateCount() {
    const remaining = todos.filter((todo) => !todo.done).length;
    todoCount.textContent = `남은 할 일: ${remaining}개`;
}

function renderTodos() {
    todoList.innerHTML = '';

    todos.forEach((todo) => {
        const li = document.createElement('li');
        li.className = 'todo-item' + (todo.done ? ' done' : '');

        const span = document.createElement('span');
        span.textContent = todo.text;
        span.addEventListener('click', () => {
            todo.done = !todo.done;
            renderTodos();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '✕';
        deleteBtn.addEventListener('click', () => {
            todos = todos.filter((t) => t.id !== todo.id);
            renderTodos();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });

    updateCount();
}

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;

    todos.push({ id: nextId++, text, done: false });
    todoInput.value = '';
    renderTodos();
});

clearDoneBtn.addEventListener('click', () => {
    todos = todos.filter((todo) => !todo.done);
    renderTodos();
});

renderTodos();
