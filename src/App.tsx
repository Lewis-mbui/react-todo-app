import { useState } from "react";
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

function App() {
  const [tasks, setTasks] = useState<Task[]>([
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

  const pendingCount = tasks.reduce((prev, todo) => {
    return prev + (todo.completed ? 0 : 1);
  }, 0);

  const currentfilter = "all";

  const addTask = (val: string) => {
    setTasks([
      ...tasks,
      {
        id: generateId(),
        title: val,
        completed: false,
      },
    ]);
  };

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
              active={currentfilter === filter.val}
            />
          ))}
        </div>
        <button className="clear-button">Clear All</button>
      </div>
      <ul className="tasks-list">
        {tasks.map((task) => {
          return <TaskItem key={task.id} title={task.title} id={task.id} />;
        })}
      </ul>
    </main>
  );
}

export default App;
