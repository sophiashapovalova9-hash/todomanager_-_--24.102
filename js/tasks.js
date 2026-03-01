let tasks = []; // Переменная для хранения задач
export const initializeTasks = (initialTasks) => { // Функция-инициализатор
    tasks = [...initialTasks];
};
export const getTasks = () => tasks; // Функция получения всех задач
export const addTask = (text, priority = "medium") => { // Функция создания новой задачи
    const task = {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
        priority: priority,
        createdAt: new Date().toISOString(),
    };
    tasks.push(task);
    return task;
};
export const updatePriority = (id, newPriority) => { // Обновление приоритета задачи
    const task = tasks.find(t => t.id === id);
    if (task) task.priority = newPriority;
};

export const toggleTask = (id) => { // Переключение статуса задачи
    const task = tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
};

export const deleteTask = (id) => { // Переключение статуса задачи
    tasks = tasks.filter((t) => t.id !== id);
};

export const clearCompleted = () => { // Удаление выполненных задач
    tasks = tasks.filter((t) => !t.completed);
};

export const getFilteredTasks = (filter) => { // Получение задач по фильтру
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
};