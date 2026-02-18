import Task from './Task';

interface TaskItem {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
}

interface TaskListProps {
  tasks: TaskItem[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  filter: 'all' | 'active' | 'completed';
}

export default function TaskList({ tasks, onToggle, onDelete, filter }: TaskListProps) {
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-300">{stats.total}</div>
          <div className="text-sm text-blue-600 dark:text-blue-300">Total Tasks</div>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800 p-4 rounded-lg border border-yellow-200 dark:border-yellow-700">
          <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-300">{stats.active}</div>
          <div className="text-sm text-yellow-600 dark:text-yellow-300">Active Tasks</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 p-4 rounded-lg border border-green-200 dark:border-green-700">
          <div className="text-3xl font-bold text-green-600 dark:text-green-300">{stats.completed}</div>
          <div className="text-sm text-green-600 dark:text-green-300">Completed</div>
        </div>
      </div>

      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              {filter === 'active' && 'No active tasks. Great job!'}
              {filter === 'completed' && 'No completed tasks yet.'}
              {filter === 'all' && 'No tasks yet. Add one to get started!'}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <Task
              key={task.id}
              id={task.id}
              title={task.title}
              priority={task.priority}
              completed={task.completed}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
