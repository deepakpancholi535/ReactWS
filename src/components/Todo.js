import React, { useState } from "react";
import { Container, Typography, Paper } from "@mui/material";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";

const Todo = () => {
  const [pending, setPending] = useState([]);
  const [completed, setCompleted] = useState([]);

  const addTask = (text) => {
    setPending([...pending, { id: Date.now(), text }]);
  };

  const completeTask = (id) => {
    const taskToComplete = pending.find((t) => t.id === id);
    setPending(pending.filter((t) => t.id !== id));
    setCompleted([...completed, taskToComplete]);
  };

  const deleteCompleted = (id) => {
    setCompleted(completed.filter((t) => t.id !== id));
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom align="center">
        ✅ Todo App
      </Typography>

      <TaskInput onAdd={addTask} />

      <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
        <TaskList
          title="🕑 Pending Tasks"
          tasks={pending}
          type="pending"
          onComplete={completeTask}
        />
      </Paper>

      <Paper elevation={3} sx={{ p: 2 }}>
        <TaskList
          title="🎯 Completed Tasks"
          tasks={completed}
          type="completed"
          onDelete={deleteCompleted}
        />
      </Paper>
    </Container>
  );
};

export default Todo;
