let tasks = [];
let nextId = 1;

function getTasks() {
  return tasks;
}

function addTask(title) {
  const task = { id: nextId++, title, completed: false };
  tasks.push(task);
  return task;
}

function deleteTask(id) {
  const index = tasks.findIndex(task => task.id === id);
  if (index !== -1) {
    tasks.splice(index, 1);
    return true;
  }
  return false;
}

function toggleTask(id) {
  const task = tasks.find(task => task.id === id);
  if (task) {
    task.completed = !task.completed;
    return task;
  }
  return null;
}

function updateTask(id, title) {
  const task = tasks.find(task => task.id === id);
  if (task) {
    task.title = title;
    return task;
  }
  return null;
}

module.exports = {
  getTasks,
  addTask,
  deleteTask,
  toggleTask,
  updateTask
};