interface Props {
  taskTitle: string;
  id: number | string;
}

const TaskDisplay = ({ taskTitle, id }: Props) => {
  return (
    <div className="task-display">
      <input type="checkbox" id={`checkbox-${id}`} />
      <label htmlFor={`checkbox-${id}`}>{taskTitle}</label>
      <div className="task-display__actions">
        <button className="task-display__btn">
          <svg className="task-display__icon">
            <use href="/icons.svg#pen-solid-full"></use>
          </svg>
        </button>
        <button className="task-display__btn">
          <svg className="task-display__icon">
            <use href="/icons.svg#trash-solid-full"></use>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskDisplay;
