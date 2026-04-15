const TaskEntryForm = () => {
  return (
    <form className="task-form">
      <input type="text" name="task" id="task" />
      <button className="add-task-btn">Add Task</button>
    </form>
  );
};

export default TaskEntryForm;
