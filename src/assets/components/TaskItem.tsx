import TaskDisplay from "./TaskDisplay";
import TaskEditForm from "./TaskEditForm";

interface Props {
  title: string;
  id: string;
  isEditing: boolean;
  onEdit: (id: string) => void;
  onDone: (task: string, id: string) => void;
  isCompleted: boolean;
  onToggle: (id: string) => void;
  onCancel: () => void;
  onDelete: (id: string) => void;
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
  onDelete,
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
          onDelete={onDelete}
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
