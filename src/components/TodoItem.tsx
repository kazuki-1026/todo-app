import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Todo, Status } from '../types/todo';
import { TagBadge } from './TagBadge';
import { formatDueDate, isDueSoon, isOverdue } from '../utils/helpers';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onTagClick: (tag: string) => void;
}

const PRIORITY_STYLES: Record<Todo['priority'], string> = {
  high: 'border-l-4 border-l-red-500',
  medium: 'border-l-4 border-l-yellow-500',
  low: 'border-l-4 border-l-green-500',
};

const PRIORITY_BADGE: Record<Todo['priority'], string> = {
  high: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  low: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
};

const STATUS_BADGE: Record<Status, { label: string; style: string }> = {
  '未実施': { label: '未実施', style: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300' },
  '対応中': { label: '対応中', style: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' },
  '完了':   { label: '完了',   style: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
  '保留':   { label: '保留',   style: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' },
};

export function TodoItem({ todo, onToggle, onEdit, onDelete, onTagClick }: TodoItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const dueDateColor = todo.dueDate
    ? isOverdue(todo.dueDate) && !todo.completed
      ? 'text-red-600 dark:text-red-400'
      : isDueSoon(todo.dueDate) && !todo.completed
      ? 'text-yellow-600 dark:text-yellow-400'
      : 'text-gray-500 dark:text-gray-400'
    : '';

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm ${PRIORITY_STYLES[todo.priority]} ${
        todo.completed ? 'opacity-60' : ''
      } transition-all hover:shadow-md`}
    >
      <div className="flex items-start gap-3 p-4">
        <button
          {...attributes}
          {...listeners}
          className="drag-handle mt-0.5 text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400 flex-shrink-0 touch-none"
          aria-label="Drag to reorder"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
          </svg>
        </button>

        <button
          onClick={() => onToggle(todo.id)}
          className={`mt-0.5 w-5 h-5 flex-shrink-0 rounded-full border-2 transition-colors ${
            todo.completed
              ? 'bg-indigo-500 border-indigo-500'
              : 'border-gray-300 dark:border-gray-600 hover:border-indigo-400'
          }`}
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {todo.completed && (
            <svg className="w-full h-full text-white p-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <span className={`font-medium ${todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : ''}`}>
              {todo.title}
            </span>
            <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full flex-shrink-0 ${PRIORITY_BADGE[todo.priority]}`}>
              {todo.priority}
            </span>
          </div>

          {todo.description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
              {todo.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${STATUS_BADGE[todo.status].style}`}>
              {STATUS_BADGE[todo.status].label}
            </span>
            {todo.assignee && (
              <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                {todo.assignee}
              </span>
            )}
            {todo.dueDate && (
              <span className={`flex items-center gap-1 text-xs ${dueDateColor}`}>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                {formatDueDate(todo.dueDate)}
              </span>
            )}
            {todo.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} onClick={() => onTagClick(tag)} />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onEdit(todo)}
            className="p-1.5 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Edit"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Delete"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
