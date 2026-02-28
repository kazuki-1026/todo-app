export type Priority = 'high' | 'medium' | 'low';

export type Status = '未実施' | '対応中' | '完了' | '保留';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  status: Status;
  assignee?: string;
  dueDate?: string;
  tags: string[];
  createdAt: string;
  order: number;
}

export type FilterStatus = 'all' | 'active' | 'completed';

export interface Filters {
  status: FilterStatus;
  priority: Priority | 'all';
  tag: string;
  search: string;
}
