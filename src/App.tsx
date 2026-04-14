import FilterButton from "./assets/components/FilterButton";
import TaskForm from "./assets/components/TaskForm";

import filters from "./data/filters";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

function App() {
  const todos: Todo[] = [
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
  ];

  const pendingCount = todos.reduce((prev, todo) => {
    return prev + (todo.completed ? 0 : 1);
  }, 0);

  const currentfilter = "all";

  return (
    <main className="app">
      <h1 className="title">
        <svg className="title__icon">
          <use href={"/icons.svg#clipboard-check-solid-full"}></use>
        </svg>
        ToDo List
      </h1>
      <TaskForm />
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
    </main>
  );
}

export default App;
