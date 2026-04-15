import type { Task } from "../../App";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  onDone: (task: string, id: string | number) => void;
  editingId: string | number;
  onEdit: (id: number | string) => void;
}

const TasksList = ({ tasks, onDone, onEdit, editingId }: Props) => {
  return (
    <ul className="tasks-list">
      {tasks.map((task) => {
        return (
          <TaskItem
            onEdit={onEdit}
            isEditing={editingId === task.id}
            key={task.id}
            title={task.title}
            id={task.id}
            onDone={onDone}
          />
        );
      })}
    </ul>
  );
};

export default TasksList;
