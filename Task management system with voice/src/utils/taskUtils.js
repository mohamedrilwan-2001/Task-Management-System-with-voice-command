export const filterTasks = (tasks, query) => {
    return tasks.filter(task => task.title.toLowerCase().includes(query.toLowerCase()));
  };