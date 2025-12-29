const STORAGE_KEY = "tasks";

export function getTasks() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const stored = localStorage.getItem(STORAGE_KEY);
      resolve(stored ? JSON.parse(stored) : []);
    }, 300);
  });
}

export function saveTasks(tasks) {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      resolve(tasks);
    }, 300);
  });
}
