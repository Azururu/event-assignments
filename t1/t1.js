// array for todo list
const todoList = [
  {
    id: 1,
    task: 'Learn HTML',
    completed: true,
  },
  {
    id: 2,
    task: 'Learn CSS',
    completed: true,
  },
  {
    id: 3,
    task: 'Learn JS',
    completed: false,
  },
  {
    id: 4,
    task: 'Learn TypeScript',
    completed: false,
  },
  {
    id: 5,
    task: 'Learn React',
    completed: false,
  },
];

// add your code here
const u = document.querySelector('ul');

function renderTodo(item) {
  const newItem = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.setAttribute('type', 'checkbox');
  checkbox.setAttribute('id', item.id);
  if (item.completed) {
    checkbox.setAttribute('checked', '');
  }

  checkbox.addEventListener('change', () => {
    item.completed = checkbox.checked;
    console.log(todoList);
  });

  const newLabel = document.createElement('label');
  newLabel.htmlFor = item.id;
  newLabel.textContent = item.task;

  const deleteButton = document.createElement('button');
  deleteButton.setAttribute('type', 'button');
  deleteButton.addEventListener('click', () => {
    const index = todoList.findIndex(t => t.id === item.id);
    todoList.splice(index, 1);
    u.removeChild(newItem);
    console.log(todoList);
  });

  newItem.appendChild(checkbox);
  newItem.appendChild(newLabel);
  newItem.appendChild(deleteButton);
  u.appendChild(newItem);
}

todoList.forEach(renderTodo);

const dialog = document.querySelector('dialog');
const form = dialog.querySelector('form');
const input = dialog.querySelector('input');

const addButton = document.querySelector('.add-btn');
addButton.addEventListener('click', () => {
  dialog.showModal();
});

function getHighestId() {
  if (todoList.length > 0) {
    let currentMax = 0;
    todoList.forEach(item => {
      if (item.id > currentMax) {
        currentMax = item.id;
      }
    });
    return currentMax;
  } else {
    return 0;
  }
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const newItem = {
    id: getHighestId() + 1,
    task: input.value,
    completed: false,
  };
  todoList.push(newItem);
  renderTodo(newItem);
  console.log(todoList);
  dialog.close();
});
