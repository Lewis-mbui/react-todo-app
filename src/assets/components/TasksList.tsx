import type { Task } from "../../App";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  onDone: (task: string, id: string) => void;
  editingId: string;
  onEdit: (id: string) => void;
  onToggle: (id: string) => void;
  onCancel: () => void;
  onDelete: (id: string) => void;
}

const TasksList = ({
  tasks,
  onDone,
  onEdit,
  editingId,
  onToggle,
  onCancel,
  onDelete,
}: Props) => {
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
            isCompleted={task.completed}
            onToggle={onToggle}
            onCancel={onCancel}
            onDelete={onDelete}
          />
        );
      })}
    </ul>
  );
};

export default TasksList;
