interface TagBadgeProps {
  tag: string;
  onClick?: () => void;
  active?: boolean;
}

const TAG_COLORS = [
  'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  'bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300',
  'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300',
];

function tagColor(tag: string): string {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) hash += tag.charCodeAt(i);
  return TAG_COLORS[hash % TAG_COLORS.length];
}

export function TagBadge({ tag, onClick, active }: TagBadgeProps) {
  const color = tagColor(tag);
  const base = `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${color}`;
  const interactive = onClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : '';
  const outline = active ? 'ring-2 ring-offset-1 ring-blue-500' : '';

  return (
    <span className={`${base} ${interactive} ${outline}`} onClick={onClick}>
      {tag}
    </span>
  );
}
