interface Props {
  taskTitle: string;
  id: number | string;
  onEdit: (id: number | string) => void;
}

const TaskDisplay = ({ taskTitle, id, onEdit }: Props) => {
  return (
    <div className="task-display">
      <input type="checkbox" id={`checkbox-${id}`} />
      <label htmlFor={`checkbox-${id}`}>{taskTitle}</label>
      <div className="task-display__actions">
        <button onClick={() => onEdit(id)} className="task-display__btn">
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
