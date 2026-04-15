import TaskDisplay from "./TaskDisplay";
import TaskEditForm from "./TaskEditForm";

interface Props {
  title: string;
  id: number | string;
  isEditing: boolean;
  onEdit: (id: number | string) => void;
  onDone: (task: string, id: string | number) => void;
}

const TaskItem = ({ title, id, isEditing, onEdit, onDone }: Props) => {
  return (
    <li className="task-item">
      {!isEditing && <TaskDisplay onEdit={onEdit} taskTitle={title} id={id} />}
      {isEditing && <TaskEditForm inputVal={title} id={id} onDone={onDone} />}
    </li>
  );
};

export default TaskItem;
