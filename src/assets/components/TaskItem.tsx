import TaskDisplay from "./TaskDisplay";
import TaskEditForm from "./TaskEditForm";

interface Props {
  title: string;
}

const TaskItem = ({ title }: Props) => {
  return (
    <li className="task-item">
      <TaskDisplay />
      <TaskEditForm />
    </li>
  );
};

export default TaskItem;
