import { useState } from "react";

interface Props {
  inputVal: string;
  id: string;
  onDone: (task: string, id: string) => void;
  onCancel: () => void;
}

const TaskEditForm = ({ inputVal, id, onDone, onCancel }: Props) => {
  const [taskValue, setTaskValue] = useState(inputVal);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newVal = taskValue.trim();
    if (!newVal) return;
    onDone(newVal, id);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setTaskValue(value);
  };

  // console.log(taskValue);

  return (
    <form onSubmit={handleSubmit} className="task-edit-form">
      <input
        onChange={handleChange}
        autoFocus
        type="text"
        name=""
        id=""
        value={taskValue}
      />
      <button type="submit" className="task-edit-btn">
        Done
      </button>
      <button
        onClick={() => onCancel()}
        type="button"
        className="task-edit-btn"
      >
        Cancel
      </button>
    </form>
  );
};

export default TaskEditForm;
