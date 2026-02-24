import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import TodoService from '../services/todoService';

function AddTodo() {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: TodoService.createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(['todos']);
      setTitle('');
      setError('');
    },
    onError: (err) => {
      setError('Failed to add todo. Please try again.');
      console.error(err);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError('Title must be at least 3 characters');
      return;
    }
    mutation.mutate({ title });
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (error) setError('');
        }}
        placeholder="Masukkan Title Todo"
        disabled={mutation.isLoading}
        className={error ? 'error' : ''}
      />
      <button 
        type="submit" 
        className="add-btn"
        disabled={mutation.isLoading}
      >
        {mutation.isLoading ? 'Adding...' : 'Add Todo'}
      </button>
      {error && <div className="error-message">{error}</div>}
    </form>
  );
}

export default AddTodo;