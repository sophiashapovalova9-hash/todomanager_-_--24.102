export const STORAGE_KEY = "todo_tasks"; // Ключ для задач в LocalStorage
export const FILTER_KEY = "todo_filter"; // Ключ для фильтра в SessionStorage
export const loadTasks = () => { // Загрузка задач из LocalStorage
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};
export const saveTasks = (tasks) => { // Сохранение задач в LocalStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};
export const loadFilter = () => sessionStorage.getItem(FILTER_KEY) || "all"; // Загрузка фильтра из SessionStorage
export const saveFilter = (filter) => // Сохранение фильтра в SessionStorage
    sessionStorage.setItem(FILTER_KEY, filter);