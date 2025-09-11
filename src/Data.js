export const currentUser = {
  id: 'current',
  name: 'Alex Thompson',
  email: 'alex@example.com',
  avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=100&h=100&fit=crop&crop=face'
};

export const mockUsers = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@example.com', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100&h=100&fit=crop&crop=face' },
  { id: '2', name: 'Marcus Johnson', email: 'marcus@example.com', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100&h=100&fit=crop&crop=face' },
  { id: '3', name: 'Elena Rodriguez', email: 'elena@example.com', avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?w=100&h=100&fit=crop&crop=face' },
  { id: '4', name: 'James Wilson', email: 'james@example.com', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=100&h=100&fit=crop&crop=face' }
];

export const initialTodos = [
  {
    id: '1',
    title: 'Design system review',
    description: 'Review and update the design system components for the new product launch',
    completed: false,
    dueDate: '2025-01-20',
    priority: 'high',
    sharedWith: [mockUsers[0], mockUsers[1]],
    createdBy: currentUser,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-15',
    category: 'Design'
  },
  {
    id: '2',
    title: 'Team standup preparation',
    description: 'Prepare talking points for weekly team standup meeting',
    completed: true,
    dueDate: '2025-01-17',
    priority: 'medium',
    sharedWith: [],
    createdBy: currentUser,
    createdAt: '2025-01-16',
    updatedAt: '2025-01-17',
    category: 'Meeting'
  },
  {
    id: '3',
    title: 'Research user feedback',
    description: 'Analyze recent user feedback and identify key improvement areas',
    completed: false,
    dueDate: '2025-01-25',
    priority: 'medium',
    sharedWith: [mockUsers[2]],
    createdBy: mockUsers[0],
    createdAt: '2025-01-14',
    updatedAt: '2025-01-16',
    category: 'Research'
  },
  {
    id: '4',
    title: 'Client presentation',
    description: 'Create slides for the quarterly business review with key client',
    completed: false,
    dueDate: '2025-01-22',
    priority: 'high',
    sharedWith: [mockUsers[1], mockUsers[3]],
    createdBy: currentUser,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-16',
    category: 'Presentation'
  }
];
