import { useEffect, useState } from "react";

import filters from "./data/filters";
import generateId from "./utils/generate-id";

import FilterButton from "./assets/components/FilterButton";
import TaskEntryForm from "./assets/components/TaskEntryForm";
import TasksList from "./assets/components/TasksList";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export type Filter = "all" | "pending" | "completed";

function App() {
  const tasksKey = "TASKS_KEY";
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentFilter, setCurrentFilter] = useState<Filter>("all");
  const [editingId, setEditingId] = useState("");

  const pendingCount = tasks.reduce((prev, todo) => {
    return prev + (todo.completed ? 0 : 1);
  }, 0);
  const visibleTasks = getVisibleTasks(currentFilter);

  function getVisibleTasks(filter: Filter) {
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
          id: "bweiwxfbj",
          title: "Buy groceries",
          completed: false,
        },
        {
          id: "eb4krxxnc",
          title: "Finish project report",
          completed: true,
        },
        {
          id: "km1o1vgq3",
          title: "Call the bank",
          completed: false,
        },
      ]);
    } else setTasks(tasks);
  }, []);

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

  function editTask(newVal: string, id: string) {
    const updatedTasks = tasks.map((t) => {
      return t.id !== id ? t : { ...t, title: newVal };
    });
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    setEditingId("");
  }

  const handleEdit = (id: string) => {
    setEditingId(id);
  };

  const handleCancel = () => {
    setEditingId("");
  };

  const toggleTask = (id: string | number) => {
    const updatedTasks = tasks.map((t) => {
      return t.id !== id ? t : { ...t, completed: !t.completed };
    });
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const deleteTask = (id: string) => {
    const updatedTasks = tasks.filter((t) => t.id !== id);
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const clearTasks = (filter: Filter) => {
    let updatedTasks: Task[] = [];

    if (filter === "all") {
      updatedTasks = [];
    } else if (filter === "pending") {
      updatedTasks = tasks.filter((t) => t.completed);
    } else {
      updatedTasks = tasks.filter((t) => !t.completed);
    }

    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  function handleClearTasks() {
    if (confirm(`Clear ${currentFilter} tasks?`)) {
      clearTasks(currentFilter);
    }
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
        <button onClick={handleClearTasks} className="clear-button">
          Clear All
        </button>
      </div>
      <TasksList
        editingId={editingId}
        tasks={visibleTasks}
        onDone={editTask}
        onEdit={handleEdit}
        onToggle={toggleTask}
        onCancel={handleCancel}
        onDelete={deleteTask}
      />
    </main>
  );
}

export default App;
