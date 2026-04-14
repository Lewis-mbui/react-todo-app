import TaskForm from "./assets/components/TaskForm";
import clipboardIcon from "/src/assets/images/clipboard-icon.svg";

function App() {
  return (
    <main className="app">
      <h1 className="title">
        <svg className="title__icon">
          <use href={"/icons.svg#clipboard-check-solid-full"}></use>
        </svg>
        ToDo List
      </h1>
      <TaskForm />
    </main>
  );
}

export default App;
