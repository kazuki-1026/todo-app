import { useState, useEffect, useCallback } from 'react';
import { Todo, Priority, Status } from '../types/todo';

const STORAGE_KEY = 'todos';

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Todo[]) : [];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export interface AddTodoInput {
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  assignee?: string;
  dueDate?: string;
  tags: string[];
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = useCallback((input: AddTodoInput) => {
    setTodos((prev) => {
      const maxOrder = prev.length > 0 ? Math.max(...prev.map((t) => t.order)) : -1;
      const newTodo: Todo = {
        id: generateId(),
        title: input.title,
        description: input.description,
        completed: false,
        priority: input.priority,
        status: input.status,
        assignee: input.assignee,
        dueDate: input.dueDate,
        tags: input.tags,
        createdAt: new Date().toISOString(),
        order: maxOrder + 1,
      };
      return [...prev, newTodo];
    });
  }, []);

  const updateTodo = useCallback((id: string, changes: Partial<Omit<Todo, 'id' | 'createdAt'>>) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...changes } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const reorderTodos = useCallback((orderedIds: string[]) => {
    setTodos((prev) => {
      const map = new Map(prev.map((t) => [t.id, t]));
      return orderedIds
        .map((id, index) => {
          const todo = map.get(id);
          if (!todo) return null;
          return { ...todo, order: index };
        })
        .filter((t): t is Todo => t !== null);
    });
  }, []);

  const getAllTags = useCallback((): string[] => {
    const tagSet = new Set<string>();
    todos.forEach((t) => t.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet).sort();
  }, [todos]);

  return { todos, addTodo, updateTodo, deleteTodo, toggleTodo, reorderTodos, getAllTags };
}
