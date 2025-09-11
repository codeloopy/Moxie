import './App.css'
import Filters from './components/Filters'
import Header from './components/Header'
import Todo from './components/Todo'
import { currentUser, initialTodos, mockUsers } from './Data';

function App() {
  return (
    <div className='max-w-md mx-auto px-4 py-4'>
      <Header currentUser={currentUser} />
      <Filters />
      {initialTodos.map(todoData => {
        return <Todo todoData={todoData} mockUser={mockUsers} key={todoData.id} />
      })}
    </div>
  )
}

export default App
