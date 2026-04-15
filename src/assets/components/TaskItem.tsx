import TaskDisplay from "./TaskDisplay";
import TaskEditForm from "./TaskEditForm";

interface Props {
  title: string;
  id: number | string;
}

const TaskItem = ({ title, id }: Props) => {
  return (
    <li className="task-item">
      <TaskDisplay taskTitle={title} id={id} />
      <TaskEditForm />
    </li>
  );
};

export default TaskItem;
