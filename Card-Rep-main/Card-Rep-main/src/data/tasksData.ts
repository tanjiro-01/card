export interface TaskItem {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
}

export const initialTasks: TaskItem[] = [
  {
    id: '1',
    title: 'Design system improvements',
    priority: 'high',
    completed: false
  },
  {
    id: '2',
    title: 'Review pull requests',
    priority: 'high',
    completed: false
  },
  {
    id: '3',
    title: 'Update documentation',
    priority: 'medium',
    completed: true
  },
  {
    id: '4',
    title: 'Fix accessibility issues',
    priority: 'medium',
    completed: false
  },
  {
    id: '5',
    title: 'Refactor authentication module',
    priority: 'high',
    completed: false
  },
  {
    id: '6',
    title: 'Schedule team meeting',
    priority: 'low',
    completed: false
  },
  {
    id: '7',
    title: 'Optimize database queries',
    priority: 'medium',
    completed: true
  },
  {
    id: '8',
    title: 'Write unit tests',
    priority: 'low',
    completed: false
  }
];
