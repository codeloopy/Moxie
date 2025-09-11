import { useState } from 'react';
import { Users } from 'lucide-react';
import { getPriorityColor, formatDate } from '../utils/utilities';
import { MoreVertical, Calendar, Check } from 'lucide-react';


export default function Todo({ todoData, mockUsers }) {
  const [todos, setTodos] = useState(todoData)
  const [selectedTodo, setSelectedTodo] = useState({})
  const [showShareModal, setShowShareModal] = useState({})

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo =>
      todoData.id === id
        ? { ...todo, completed: !todoData.completed, updatedAt: new Date().toISOString() }
        : todo
    ));
  };

  return (
    <div key={todoData.id}className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200 hover:shadow-md ${todoData.completed ? 'opacity-75' : ''}`}>
      <div className="p-4">
        <div className="flex items-start space-x-3">
          <button onClick={() => toggleTodo(todoData.id)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${todoData.completed? 'bg-indigo-500 border-indigo-500': 'border-gray-300 hover:border-indigo-400'}`}>
            {todoData.completed && <Check className="w-4 h-4 text-white" />}
          </button>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className={`font-semibold text-gray-900 ${
                todoData.completed ? 'line-through text-gray-500' : ''
              }`}>
                {todoData.title}
              </h3>
              <button
                onClick={() => {
                  setSelectedTodo(todoData);
                  setShowShareModal(true);
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            {todoData.description && (
              <p className={`text-sm text-gray-600 mb-3 ${
                todoData.completed ? 'line-through' : ''
              }`}>
                {todoData.description}
              </p>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-lg border ${getPriorityColor(todoData.priority)}`}>
                  {todoData.priority}
                </span>
                {todoData.category && (
                  <span className="px-2 py-1 text-xs font-medium rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
                    {todoData.category}
                  </span>
                )}
              </div>

              {todoData.dueDate && (
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <Calendar className="w-3 h-3" />
                  <span>{formatDate(todoData.dueDate)}</span>
                </div>
              )}
            </div>

            {todoData.sharedWith.length > 0 && (
              <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-gray-100">
                <Users className="w-4 h-4 text-gray-400" />
                <div className="flex -space-x-2">
                  {todoData.sharedWith.slice(0, 3).map((user) => (
                    <img
                      key={user.id}
                      src={user.avatar}
                      alt={user.name}
                      className="w-6 h-6 rounded-full object-cover border-2 border-white"
                      title={user.name}
                    />
                  ))}
                  {todoData.sharedWith.length > 3 && (
                    <div className="w-6 h-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">
                      <span className="text-xs text-gray-600">+{todoData.sharedWith.length - 3}</span>
                    </div>
                  )}
                </div>
                <span className="text-xs text-gray-500">
                  Shared with {todoData.sharedWith.length} {todoData.sharedWith.length === 1 ? 'person' : 'people'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
