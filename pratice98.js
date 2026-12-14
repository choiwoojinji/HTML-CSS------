const STORAGE_KEY = 'pratice98-todos';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const count = document.getElementById('todo-count');
const clearBtn = document.getElementById('todo-clear');

let todos = loadTodos();

function loadTodos() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
    list.innerHTML = '';

    todos.forEach((todo) => {
        const li = document.createElement('li');
        li.className = 'todo-item' + (todo.done ? ' done' : '');
        li.dataset.id = todo.id;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.done;

        const text = document.createElement('span');
        text.className = 'todo-text';
        text.textContent = todo.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'todo-delete';
        deleteBtn.textContent = '×';

        li.appendChild(checkbox);
        li.appendChild(text);
        li.appendChild(deleteBtn);
        list.appendChild(li);

        checkbox.addEventListener('change', () => toggleTodo(todo.id));
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
    });

    const remaining = todos.filter((todo) => !todo.done).length;
    count.textContent = `${remaining}개 남음`;
}

function addTodo(text) {
    todos.push({ id: Date.now(), text, done: false });
    saveTodos();
    render();
}

function toggleTodo(id) {
    todos = todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
    );
    saveTodos();
    render();
}

function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    saveTodos();
    render();
}

function clearDone() {
    todos = todos.filter((todo) => !todo.done);
    saveTodos();
    render();
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTodo(text);
    input.value = '';
    input.focus();
});

clearBtn.addEventListener('click', clearDone);

render();
