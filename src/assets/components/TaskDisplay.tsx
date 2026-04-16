import { useEffect, useRef } from "react";

interface Props {
  taskTitle: string;
  id: string;
  onEdit: (id: string) => void;
  isCompleted: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskDisplay = ({
  taskTitle,
  id,
  onEdit,
  isCompleted,
  onToggle,
  onDelete,
}: Props) => {
  const checkboxRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (checkboxRef.current !== null) {
      const checkBox = checkboxRef.current;
      if (isCompleted) checkBox.checked = true;
      else checkBox.checked = false;
    }
  }, [isCompleted]);

  const handleClick = () => {
    if (confirm("Delete this task")) {
      onDelete(id);
    }
  };

  return (
    <div className="task-display">
      <input
        onClick={() => onToggle(id)}
        ref={checkboxRef}
        type="checkbox"
        id={`checkbox-${id}`}
      />
      <label
        className={`${isCompleted ? "completed" : ""}`}
        htmlFor={`checkbox-${id}`}
      >
        {taskTitle}
      </label>
      <div className="task-display__actions">
        <button onClick={() => onEdit(id)} className="task-display__btn">
          {!isCompleted && (
            <svg className="task-display__icon">
              <use href="/icons.svg#pen-solid-full"></use>
            </svg>
          )}
        </button>
        <button onClick={handleClick} className="task-display__btn">
          <svg className="task-display__icon">
            <use href="/icons.svg#trash-solid-full"></use>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskDisplay;
