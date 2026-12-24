const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const counter = document.getElementById('counter');

const STORAGE_KEY = 'pratice108-todos';
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function updateCounter() {
    const doneCount = todos.filter((todo) => todo.done).length;
    counter.textContent = `${doneCount} / ${todos.length} 완료`;
}

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = 'todo-item' + (todo.done ? ' done' : '');

        const span = document.createElement('span');
        span.textContent = todo.text;
        span.addEventListener('click', () => {
            todo.done = !todo.done;
            save();
            renderTodos();
        });

        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-btn';
        removeBtn.textContent = '삭제';
        removeBtn.addEventListener('click', () => {
            todos.splice(index, 1);
            save();
            renderTodos();
        });

        li.appendChild(span);
        li.appendChild(removeBtn);
        todoList.appendChild(li);
    });
    updateCounter();
}

function addTodo() {
    const text = todoInput.value.trim();
    if (!text) return;
    todos.push({ text, done: false });
    todoInput.value = '';
    save();
    renderTodos();
}

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTodo();
});

renderTodos();
