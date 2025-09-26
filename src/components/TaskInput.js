import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

const TaskInput = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', mb: 2 }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Enter task"
        value={text}
        onChange={(e) => setText(e.target.value)}
        size="small"
      />
      <Button type="submit" variant="contained" sx={{ ml: 1, px: 3 }}>
        Add
      </Button>
    </Box>
  );
};

export default TaskInput;