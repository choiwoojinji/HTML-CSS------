const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

let draggingItem = null;

function createTodoItem(text) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.draggable = true;

    const span = document.createElement('span');
    span.textContent = text;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = '✕';

    li.appendChild(span);
    li.appendChild(removeBtn);

    span.addEventListener('click', () => {
        li.classList.toggle('done');
    });

    removeBtn.addEventListener('click', () => {
        li.remove();
    });

    li.addEventListener('dragstart', () => {
        draggingItem = li;
        li.classList.add('dragging');
    });

    li.addEventListener('dragend', () => {
        li.classList.remove('dragging');
        draggingItem = null;
    });

    li.addEventListener('dragover', (e) => {
        e.preventDefault();
        li.classList.add('drag-over');
    });

    li.addEventListener('dragleave', () => {
        li.classList.remove('drag-over');
    });

    li.addEventListener('drop', () => {
        li.classList.remove('drag-over');
        if (!draggingItem || draggingItem === li) return;

        const items = [...todoList.children];
        const draggingIndex = items.indexOf(draggingItem);
        const targetIndex = items.indexOf(li);

        if (draggingIndex < targetIndex) {
            li.after(draggingItem);
        } else {
            li.before(draggingItem);
        }
    });

    return li;
}

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;

    todoList.appendChild(createTodoItem(text));
    todoInput.value = '';
    todoInput.focus();
});
