const input = document.querySelector('.todo-text');
const addButton = document.querySelector('.todo-add');
const list = document.querySelector('.todo-list');

const addTodo = () => {
    const text = input.value.trim();
    if (!text) return;

    const item = document.createElement('li');
    item.className = 'todo-item';
    item.innerHTML = `
        <input type="checkbox" class="todo-check">
        <span class="todo-label">${text}</span>
        <button class="todo-delete">삭제</button>
    `;

    item.querySelector('.todo-check').addEventListener('change', () => {
        item.classList.toggle('done');
    });

    item.querySelector('.todo-delete').addEventListener('click', () => {
        item.remove();
    });

    list.appendChild(item);
    input.value = '';
    input.focus();
};

addButton.addEventListener('click', addTodo);

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') addTodo();
});
