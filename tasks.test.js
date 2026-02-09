const tasks = require('./tasks');

describe('Tasks', () => {
  beforeEach(() => {
    // Reset tasks before each test
    tasks.getTasks().length = 0;
  });

  test('should add a task', () => {
    const task = tasks.addTask('Test task');
    expect(task).toEqual({ id: 1, title: 'Test task', completed: false });
    expect(tasks.getTasks()).toHaveLength(1);
  });

  test('should get all tasks', () => {
    tasks.addTask('Task 1');
    tasks.addTask('Task 2');
    const allTasks = tasks.getTasks();
    expect(allTasks).toHaveLength(2);
    expect(allTasks[0].title).toBe('Task 1');
    expect(allTasks[1].title).toBe('Task 2');
  });

  test('should delete a task', () => {
    const task = tasks.addTask('Task to delete');
    const success = tasks.deleteTask(task.id);
    expect(success).toBe(true);
    expect(tasks.getTasks()).toHaveLength(0);
  });

  test('should toggle task completion', () => {
    const task = tasks.addTask('Toggle task');
    const toggled = tasks.toggleTask(task.id);
    expect(toggled.completed).toBe(true);
    const toggledAgain = tasks.toggleTask(task.id);
    expect(toggledAgain.completed).toBe(false);
  });

  test('should update task title', () => {
    const task = tasks.addTask('Old title');
    const updated = tasks.updateTask(task.id, 'New title');
    expect(updated.title).toBe('New title');
  });

  test('should not toggle non-existent task', () => {
    const result = tasks.toggleTask(999);
    expect(result).toBe(null);
  });

  test('should not update non-existent task', () => {
    const result = tasks.updateTask(999, 'New title');
    expect(result).toBe(null);
  });
});