const inputBox = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const clearAll = document.getElementById('clearAll');

function saveData() {
  localStorage.setItem('tasks', taskList.innerHTML);
}

function showTasks() {
  taskList.innerHTML = localStorage.getItem('tasks') || '';
}

addBtn.addEventListener('click', () => {
  if (inputBox.value.trim() === '') {
    alert('Please enter a task!');
    return;
  }

  const li = document.createElement('li');
  li.innerHTML = `
    ${inputBox.value}
    <span>✖</span>
  `;
  taskList.appendChild(li);
  inputBox.value = '';
  saveData();
});

taskList.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('completed');
    saveData();
  } else if (e.target.tagName === 'SPAN') {
    e.target.parentElement.remove();
    saveData();
  }
});

clearAll.addEventListener('click', () => {
  taskList.innerHTML = '';
  saveData();
});

showTasks();
