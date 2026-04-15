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
