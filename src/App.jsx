import { useState } from 'react'


function App() {
  const [todos, setTodos] = useState([]);
  const appendTodo = (e) => {
    e.preventDefault();
    const newTodo = e.target.children[0].value
    if (!newTodo.trim()) return;
    setTodos([...todos, newTodo]);
    e.target.reset();
  }
  return (
    <>
      <div className='min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-100 flex justify-center items-center p-5'>
        <div className='w-full max-w-lg bg-white rounded-2xl shadow-2xl shadow-indigo-100 p-8 border border-gray-100'>
          <h1 className='text-3xl font-bold text-center text-gray-800 mb-8'>Todo App</h1>
          <form action="" onSubmit={appendTodo} className='flex items-center gap-3 mb-8'>
            <input type="text" className='flex-1 min-w-0 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition duration-300 text-gray-700'/>
            <button className='px-6 py-3 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg hover:shadow-indigo-200 active:scale-95 transition duration-300 cursor-pointer'>Submit</button>
          </form>
          <ul className='flex flex-col gap-3'>
            {todos.map((newElement, index)=>{
              return <li className='flex items-center justify-between bg-gray-50 border border-gray-200 px-5 py-4 rounded-xl text-gray-700 font-medium' key={index}>{newElement}</li>
            })}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
