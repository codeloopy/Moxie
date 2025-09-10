import { useState } from 'react'

export default function Filters() {
  const [filterPriority, setFilterPriority] = useState('all')

  return (
    <div className="max-w-md mx-auto px-4 py-3">
      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        <button
          onClick={() => setFilterPriority('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
            filterPriority === 'all'
              ? 'bg-indigo-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilterPriority('high')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
            filterPriority === 'high'
              ? 'bg-red-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          High Priority
        </button>
        <button
          onClick={() => setFilterPriority('medium')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
            filterPriority === 'medium'
              ? 'bg-yellow-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          Medium
        </button>
        <button
          onClick={() => setFilterPriority('low')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
            filterPriority === 'low'
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          Low
        </button>
      </div>
    </div>
  )
}
