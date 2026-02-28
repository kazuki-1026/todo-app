import { useState, useMemo } from 'react';
import { useTodos } from './hooks/useTodos';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { TodoList } from './components/TodoList';
import { TodoForm } from './components/TodoForm';
import { Todo, Filters } from './types/todo';
import { AddTodoInput } from './hooks/useTodos';

const DEFAULT_FILTERS: Filters = {
  status: 'all',
  priority: 'all',
  tag: '',
  search: '',
};

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { todos, addTodo, updateTodo, deleteTodo, toggleTodo, reorderTodos, getAllTags } = useTodos();

  const [showForm, setShowForm] = useState(false);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  function handleFiltersChange(partial: Partial<Filters>) {
    setFilters((f) => ({ ...f, ...partial }));
  }

  function handleEdit(todo: Todo) {
    setEditTodo(todo);
    setShowForm(true);
  }

  function handleFormClose() {
    setShowForm(false);
    setEditTodo(null);
  }

  function handleFormSubmit(input: AddTodoInput) {
    if (editTodo) {
      updateTodo(editTodo.id, {
        title: input.title,
        description: input.description,
        priority: input.priority,
        status: input.status,
        assignee: input.assignee,
        dueDate: input.dueDate,
        tags: input.tags,
      });
    } else {
      addTodo(input);
    }
  }

  function handleTagClick(tag: string) {
    setFilters((f) => ({ ...f, tag: f.tag === tag ? '' : tag }));
  }

  const filteredTodos = useMemo(() => {
    const search = filters.search.toLowerCase();
    return todos
      .filter((t) => {
        if (filters.status === 'active' && t.completed) return false;
        if (filters.status === 'completed' && !t.completed) return false;
        if (filters.priority !== 'all' && t.priority !== filters.priority) return false;
        if (filters.tag && !t.tags.includes(filters.tag)) return false;
        if (search && !t.title.toLowerCase().includes(search) && !(t.description ?? '').toLowerCase().includes(search)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.order - b.order);
  }, [todos, filters]);

  const activeCount = useMemo(() => todos.filter((t) => !t.completed).length, [todos]);

  return (
    <div className="min-h-screen">
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        totalCount={todos.length}
        activeCount={activeCount}
      />

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        <FilterBar
          filters={filters}
          onChange={handleFiltersChange}
          allTags={getAllTags()}
        />

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredTodos.length} of {todos.length} todos
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add TODO
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onEdit={handleEdit}
          onDelete={deleteTodo}
          onReorder={reorderTodos}
          onTagClick={handleTagClick}
        />
      </main>

      {showForm && (
        <TodoForm
          onSubmit={handleFormSubmit}
          onClose={handleFormClose}
          editTodo={editTodo}
        />
      )}
    </div>
  );
}
