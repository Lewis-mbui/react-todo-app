interface Props {
  taskTitle: string;
  id: number;
}

const TaskDisplay = ({ taskTitle, id }: Props) => {
  return (
    <div className="task-display">
      <input type="checkbox" id={`checkbox-${id}`} />
      <label htmlFor={`checkbox-${id}`}>{taskTitle}</label>
      <div className="task-display__actions">
        <button>
          <svg className="icon">
            <use href="/icons.svg#pen-solid-full"></use>
          </svg>
        </button>
        <button>
          <svg className="icon">
            <use href="/icons.svg#trash-solid-full"></use>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskDisplay;
