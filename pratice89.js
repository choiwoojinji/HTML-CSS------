const dragList = document.querySelector('.drag-list');
const dragItems = document.querySelectorAll('.drag-item');

let draggedItem = null;

dragItems.forEach((item) => {
    item.addEventListener('dragstart', () => {
        draggedItem = item;
        item.classList.add('dragging');
    });

    item.addEventListener('dragend', () => {
        draggedItem = null;
        item.classList.remove('dragging');
        dragItems.forEach((el) => el.classList.remove('drag-over'));
    });

    item.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (item !== draggedItem) {
            item.classList.add('drag-over');
        }
    });

    item.addEventListener('dragleave', () => {
        item.classList.remove('drag-over');
    });

    item.addEventListener('drop', () => {
        if (item === draggedItem) return;

        const items = Array.from(dragList.children);
        const draggedIndex = items.indexOf(draggedItem);
        const targetIndex = items.indexOf(item);

        if (draggedIndex < targetIndex) {
            item.after(draggedItem);
        } else {
            item.before(draggedItem);
        }

        item.classList.remove('drag-over');
    });
});
