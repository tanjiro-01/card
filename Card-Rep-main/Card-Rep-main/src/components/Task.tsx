import { useState } from 'react';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';

interface TaskProps {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function Task({ id, title, priority, completed, onToggle, onDelete }: TaskProps) {
  const [isHovering, setIsHovering] = useState(false);

  const priorityStyles = {
    low: 'bg-blue-100 text-blue-700 border-blue-300',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    high: 'bg-red-100 text-red-700 border-red-300'
  };

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all duration-200 group ${
        completed
          ? 'bg-gray-50 border-gray-200 dark:bg-gray-900 dark:border-gray-700'
          : 'bg-white border-gray-200 hover:border-blue-300 dark:bg-gray-800 dark:border-gray-700 dark:hover:border-blue-500'
      }`}
    >
      <button
        onClick={() => onToggle(id)}
        className="flex-shrink-0 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        aria-label="Toggle task"
      >
        {completed ? (
          <CheckCircle2 className="w-6 h-6 text-green-500" />
        ) : (
          <Circle className="w-6 h-6" />
        )}
      </button>

      <div className="flex-grow">
        <p
          className={`text-lg font-medium transition-all duration-200 ${
            completed
              ? 'line-through text-gray-500 dark:text-gray-400'
              : 'text-gray-900 dark:text-white'
          }`}
        >
          {title}
        </p>
      </div>

      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${priorityStyles[priority]}`}>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </span>

      {isHovering && (
        <button
          onClick={() => onDelete(id)}
          className="flex-shrink-0 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors transform hover:scale-110"
          aria-label="Delete task"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
