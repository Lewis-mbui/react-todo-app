import { useRef } from "react";

interface Props {
  onAddTask: (value: string) => void;
}

const TaskEntryForm = ({ onAddTask }: Props) => {
  let timeoutId: undefined | number;
  const taskInputRef = useRef<HTMLInputElement>(null);
  const addedMessageRef = useRef<HTMLParagraphElement>(null);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (taskInputRef.current !== null) {
      const { value } = taskInputRef.current;
      console.log(value);
      if (!value.trim()) return;
      taskInputRef.current.value = "";
      addedMessageRef.current?.classList.add("active");
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        addedMessageRef.current?.classList.remove("active");
      }, 900);
      onAddTask(value);
    } else return;
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="task-form">
        <input
          ref={taskInputRef}
          placeholder="Add your task"
          type="text"
          name="task"
          id="task"
        />
        <button className="add-task-btn">Add Task</button>
      </form>
      <p ref={addedMessageRef} className="added-message">
        Task Added!
      </p>
    </>
  );
};

export default TaskEntryForm;
