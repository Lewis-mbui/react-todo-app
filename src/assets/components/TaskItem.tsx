import TaskDisplay from "./TaskDisplay";
import TaskEditForm from "./TaskEditForm";

interface Props {
  title: string;
  id: number | string;
  isEditing: boolean;
  onEdit: (id: number | string) => void;
}

const TaskItem = ({ title, id, isEditing, onEdit }: Props) => {
  return (
    <li className="task-item">
      {!isEditing && <TaskDisplay onEdit={onEdit} taskTitle={title} id={id} />}
      {isEditing && <TaskEditForm />}
    </li>
  );
};

export default TaskItem;
