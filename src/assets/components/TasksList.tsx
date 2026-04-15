import { useState } from "react";
import type { Task } from "../../App";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
}

const TasksList = ({ tasks }: Props) => {
  const [editingIndex, setEditingIndex] = useState<number | string>(-1);

  const handleEdit = (id: string | number) => {
    setEditingIndex(id);
  };

  return (
    <ul className="tasks-list">
      {tasks.map((task) => {
        return (
          <TaskItem
            onEdit={handleEdit}
            isEditing={editingIndex === task.id}
            key={task.id}
            title={task.title}
            id={task.id}
          />
        );
      })}
    </ul>
  );
};

export default TasksList;
