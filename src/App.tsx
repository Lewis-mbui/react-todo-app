import { useEffect, useState } from "react";
import FilterButton from "./assets/components/FilterButton";
import TaskEntryForm from "./assets/components/TaskEntryForm";
import TaskItem from "./assets/components/TaskItem";

import filters from "./data/filters";
import generateId from "./utils/generate-id";

interface Task {
  id: number | string;
  title: string;
  completed: boolean;
}

export type Filter = "all" | "pending" | "completed";

function App() {
  const tasksKey = "TASKS_KEY";
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentFilter, setCurrentFilter] = useState<Filter>("all");
  const visibleTasks = getVisibleTasks(currentFilter);

  function getVisibleTasks(filter: "all" | "pending" | "completed") {
    if (filter === "all") return tasks;
    if (filter === "pending") return tasks.filter((task) => !task.completed);
    if (filter === "completed") return tasks.filter((task) => task.completed);
    return [];
  }

  useEffect(() => {
    const tasks = loadTasks();
    if (tasks === null) {
      setTasks([
        {
          id: 1,
          title: "Buy groceries",
          completed: false,
        },
        {
          id: 2,
          title: "Finish project report",
          completed: true,
        },
        {
          id: 3,
          title: "Call the bank",
          completed: false,
        },
      ]);
    } else setTasks(tasks);
  }, []);

  const pendingCount = tasks.reduce((prev, todo) => {
    return prev + (todo.completed ? 0 : 1);
  }, 0);

  function changeFilter(filter: Filter) {
    setCurrentFilter(filter);
  }

  function saveTasks(tasks: Task[]) {
    localStorage.setItem(tasksKey, JSON.stringify(tasks));
  }

  function loadTasks() {
    let tasks: Task[] = [];

    const str = localStorage.getItem(tasksKey);
    if (str === null) return null;
    tasks = JSON.parse(str) as Task[];
    return tasks;
  }

  function addTask(val: string) {
    const updatedTasks = [
      ...tasks,
      {
        id: generateId(),
        title: val,
        completed: false,
      },
    ];
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  }

  return (
    <main className="app">
      <h1 className="title">
        <svg className="title__icon">
          <use href={"/icons.svg#clipboard-check-solid-full"}></use>
        </svg>
        ToDo List
      </h1>
      <TaskEntryForm onAddTask={addTask} />
      <p className="info">
        You have <span className="pending-count">{pendingCount}</span> task(s)
        to complete
      </p>
      <div className="todo-actions">
        <div className="todo-nav">
          {filters.map((filter) => (
            <FilterButton
              key={filter.val}
              text={filter.title}
              filter={filter.val}
              active={currentFilter === filter.val}
              onClick={changeFilter}
            />
          ))}
        </div>
        <button className="clear-button">Clear All</button>
      </div>
      <ul className="tasks-list">
        {visibleTasks.map((task) => {
          return <TaskItem key={task.id} title={task.title} id={task.id} />;
        })}
      </ul>
    </main>
  );
}

export default App;
