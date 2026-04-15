import TaskDisplay from "./TaskDisplay";
import TaskEditForm from "./TaskEditForm";

interface Props {
  title: string;
  id: number | string;
  isEditing: boolean;
  onEdit: (id: number | string) => void;
  onDone: (task: string, id: string | number) => void;
  isCompleted: boolean;
  onToggle: (id: number | string) => void;
  onCancel: () => void;
}

const TaskItem = ({
  title,
  id,
  isEditing,
  onEdit,
  onDone,
  isCompleted,
  onToggle,
  onCancel,
}: Props) => {
  return (
    <li className="task-item">
      {!isEditing && (
        <TaskDisplay
          onEdit={onEdit}
          taskTitle={title}
          id={id}
          isCompleted={isCompleted}
          onToggle={onToggle}
        />
      )}
      {isEditing && (
        <TaskEditForm
          inputVal={title}
          id={id}
          onDone={onDone}
          onCancel={onCancel}
        />
      )}
    </li>
  );
};

export default TaskItem;
