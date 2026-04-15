const TaskEntryForm = () => {
  return (
    <form className="task-form">
      <input placeholder="Add your task" type="text" name="task" id="task" />
      <button className="add-task-btn">Add Task</button>
    </form>
  );
};

export default TaskEntryForm;
