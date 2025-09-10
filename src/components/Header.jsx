import { useState } from 'react'
import SearchBar from './SearchBar'
import { Check, Bell} from 'lucide-react';
import { currentUserData } from '../Data';

export default function Header() {
  const [completedCount, setCompletedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0)
  const [currentUser, setCurrentUser] = useState(currentUserData)
  return (
    <div>
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Moxie</h1>
                <small>Productivity Supercharged</small>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <img src={currentUser.avatar} alt="Profile" className="w-10 h-10 rounded-xl object-cover" />
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
            ></div>
            <p className="text-xs text-gray-500">{completedCount} of {totalCount} completed</p>
          </div>
          <SearchBar />
        </div>
      </header>
    </div>
  )
}
