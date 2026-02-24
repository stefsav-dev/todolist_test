import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Modal from 'react-modal';
import TodoService from '../services/todoService';
import './TodoList.css';

Modal.setAppElement('#root');

function TodoList({ searchTerm }) {
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: todos = [], isLoading, isError, error } = useQuery({
    queryKey: ['todos', searchTerm],
    queryFn: () => TodoService.getTodos(searchTerm),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => TodoService.updateTodo(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['todos']);
    },
  });

  const handleStatusChange = (todo, newStatus) => {
    if (newStatus === 'problem') {
      const problemDesc = prompt('Describe the problem:');
      if (problemDesc && problemDesc.trim()) {
        updateMutation.mutate({
          id: todo.id,
          data: { status: newStatus, problem_desc: problemDesc }
        });
      }
    } else {
      updateMutation.mutate({
        id: todo.id,
        data: { status: newStatus }
      });
    }
  };

  const openModal = (todo) => {
    setSelectedTodo(todo);
    setModalIsOpen(true);
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'created': return 'status-created';
      case 'on_going': return 'status-on_going';
      case 'completed': return 'status-completed';
      case 'problem': return 'status-problem';
      default: return '';
    }
  };

  if (isLoading) return <div className="loading">Loading todos...</div>;
  
  if (isError) return (
    <div className="error-display">
      Error loading todos: {error?.message || 'Unknown error'}
    </div>
  );

  return (
    <div className="todo-list-container">
      {todos.length === 0 ? (
        <div className="empty-state">
          {searchTerm ? 'No todos match your search' : 'No todos yet. Add one above!'}
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {todos.map((todo, index) => (
              <tr key={todo.id}>
                <td>{index + 1}</td>
                <td>{todo.title}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(todo.status)}`}>
                    {todo.status.replace('_', ' ').toUpperCase()}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="view-btn"
                      onClick={() => openModal(todo)}
                    >
                      View Details
                    </button>
                    <select 
                      className="status-select"
                      value={todo.status}
                      onChange={(e) => handleStatusChange(todo, e.target.value)}
                      disabled={updateMutation.isLoading}
                    >
                      <option value="created">Created</option>
                      <option value="on_going">On Going</option>
                      <option value="completed">Completed</option>
                      <option value="problem">Problem</option>
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        className="modal"
        overlayClassName="overlay"
      >
        {selectedTodo && (
          <div className="todo-details">
            <h2>Todo Details</h2>
            <p><strong>Title:</strong> {selectedTodo.title}</p>
            <p><strong>Status:</strong> 
              <span className={`status-badge ${getStatusClass(selectedTodo.status)}`}>
                {selectedTodo.status.replace('_', ' ').toUpperCase()}
              </span>
            </p>
            {selectedTodo.problem_desc && (
              <p><strong>Problem Description:</strong> {selectedTodo.problem_desc}</p>
            )}
            {selectedTodo.ai_recommendation && (
              <div className="ai-recommendation">
                <strong>AI Recommendation:</strong>
                <p>{selectedTodo.ai_recommendation}</p>
              </div>
            )}
            <button className="close-btn" onClick={() => setModalIsOpen(false)}>
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default TodoList;