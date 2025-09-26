import React, { useState } from 'react';
import {
  ListItem,
  Checkbox,
  TextField,
  IconButton,
  ListItemText,
  Box,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(task.id, editText);
      setIsEditing(false);
    }
  };

  return (
    <ListItem
      disablePadding
      sx={{
        mb: 1,
        p: 1,
        borderRadius: 1,
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      }}
      secondaryAction={
        isEditing ? (
          <IconButton edge="end" aria-label="save" onClick={handleSave}>
            <SaveIcon />
          </IconButton>
        ) : (
          <Box>
            <IconButton
              edge="end"
              aria-label="edit"
              onClick={() => setIsEditing(true)}
              disabled={task.completed}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              edge="end"
              aria-label="delete"
              onClick={() => onDelete(task.id)}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        )
      }
    >
      <Checkbox
        edge="start"
        checked={task.completed}
        tabIndex={-1}
        disableRipple
        onChange={() => onToggle(task.id)}
      />
      {isEditing ? (
        <TextField
          variant="standard"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSave()}
          fullWidth
          autoFocus
        />
      ) : (
        <ListItemText
          primary={task.text}
          sx={{
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? 'text.secondary' : 'text.primary',
          }}
        />
      )}
    </ListItem>
  );
};

export default TaskItem;