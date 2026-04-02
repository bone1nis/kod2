const tasks = [
  {
    id: 1,
    title: "Настроить роутинг",
    estimate: 5,
    priority: 3,
    assignee: "Анна",
    status: "todo",
    dependsOn: []
  },
  {
    id: 2,
    title: "Сделать авторизацию",
    estimate: 8,
    priority: 5,
    assignee: "Иван",
    status: "in-progress",
    dependsOn: []
  },
  {
    id: 3,
    title: "Профиль пользователя",
    estimate: 6,
    priority: 4,
    assignee: "Анна",
    status: "todo",
    dependsOn: [2]
  },
  {
    id: 4,
    title: "API для профиля",
    estimate: 7,
    priority: 5,
    assignee: "Олег",
    status: "done",
    dependsOn: []
  },
  {
    id: 5,
    title: "Редактирование профиля",
    estimate: 4,
    priority: 4,
    assignee: "Анна",
    status: "todo",
    dependsOn: [3]
  }
];

const getAvailableTasks = (tasks) => {
  return tasks.filter(task => {
    if (task.status !== "todo") return false;

    const depsAreDone = task.dependsOn.every(id => {
      const dep = tasks.find(t => t.id === id);
      return dep.status === "done";
    });

    return depsAreDone;
  });
};

const sortTasks = (tasks) => {
  return [...tasks].sort((a, b) => {
    if (a.priority !== b.priority) {
      return b.priority - a.priority;
    }
    return a.estimate - b.estimate;
  });
};

const calcWorkload = (availableTasks, allTasks) => {
  const assignees = allTasks.map(t => t.assignee);
  const unique = assignees.filter((name, i) => assignees.indexOf(name) === i);

  return unique.reduce((result, name) => {
    const hours = availableTasks
      .filter(t => t.assignee === name)
      .reduce((sum, t) => sum + t.estimate, 0);
    result[name] = hours;
    return result;
  }, {});
};

const getOverloaded = (workload) => {
  return Object.keys(workload).filter(name => workload[name] > 10);
};

const buildSprint = (sortedTasks) => {
  let total = 0;
  return sortedTasks.filter(task => {
    if (total + task.estimate <= 15) {
      total += task.estimate;
      return true;
    }
    return false;
  });
};


const availableTasks = getAvailableTasks(tasks);
const sortedTasks    = sortTasks(availableTasks);
const workload       = calcWorkload(availableTasks, tasks);
const overloaded     = getOverloaded(workload);
const finalSprint    = buildSprint(sortedTasks);
const sprintTotal    = finalSprint.reduce((sum, t) => sum + t.estimate, 0);

console.log("Доступные задачи:", availableTasks);
console.log("Отсортированные задачи:", sortedTasks);
console.log("Нагрузка по разработчикам:", workload);
console.log("Перегруженные:", overloaded);
console.log("Финальный спринт:", finalSprint);
console.log(`Общий объём спринта: ${sprintTotal} часов`);
