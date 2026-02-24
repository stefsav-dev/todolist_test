import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import SearchTodo from './components/SearchTodo';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <QueryClientProvider client={queryClient}>
      <div className="App">
        <header className="App-header">
          <h1>Todo App</h1>
        </header>
        <main className="container">
          <div className="control-bar">
            <AddTodo />
            <SearchTodo onSearch={setSearchTerm} />
          </div>
          <TodoList searchTerm={searchTerm} />
        </main>
      </div>
    </QueryClientProvider>
  );
}

export default App;