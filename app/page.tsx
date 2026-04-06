'use client'

import { useEffect, useState } from 'react'
import supabase from './supabase/supabase.config'

export default function App() {
  const [newTodo, setNewTodo] = useState('')
  const [todoList, setTodoList] = useState<any[]>([])

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    const { data, error } = await supabase.from("TodoList").select("*")
    if (error) {
      alert("Error fetching: " + error.message)
    } else {
      setTodoList(data || [])
    }
  }

  const addTodo = async () => {
    const newTodoData = {
      name: newTodo,
      isCompleted: false,
    }
    const { data, error } = await supabase
      .from("TodoList")
      .insert([newTodoData])
      // Depending on Supabase settings, returning minimal or representation. By default V2 doesn't return data.
      .select() 
      .single()

    if (error) {
      alert("Error adding todo: " + error.message)
    } else {
      if (data) {
        setTodoList((prev) => [...prev, data])
      } else {
        // Fallback fetch if data wasn't returned from insert
        fetchTodos()
      }
      setNewTodo("")
    }
  }

  const completeTask = async (id: string, isCompleted: boolean) => {
    const { data, error } = await supabase
      .from("TodoList")
      .update({ isCompleted: !isCompleted })
      .eq("id", id)

    if (error) {
      alert("Error toggling task: " + error.message)
    } else {
      const updatedTodoList = todoList.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !isCompleted } : todo
      )
      setTodoList(updatedTodoList)
    }
  }

  const deleteTask = async (id: string) => {
    const { data, error } = await supabase
      .from("TodoList")
      .delete()
      .eq("id", id)

    if (error) {
      alert("Error deleting task: " + error.message)
    } else {
      setTodoList((prev) => prev.filter((todo) => todo.id !== id))
    }
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 text-white" >
      <h1 className="text-2xl font-bold">Todo List</h1>
      
      <div>
        <input 
          type="text" 
          placeholder="New Todo..."
          className="border-2 text-black bg-white p-1 rounded" 
          value={newTodo} 
          onChange={(e) => setNewTodo(e.target.value)} 
        />
        <button className="border p-2 ml-2 rounded hover:bg-zinc-800" onClick={addTodo}>Add Todo Item</button>
      </div>

      <ul className="w-full max-w-md">
        {todoList.map((todo) => (
          <li key={todo.id} className="flex gap-4 items-center mb-2 justify-between">
            <p className={todo.isCompleted ? "line-through text-gray-500" : ""}>{todo.name}</p>
            <div className="flex gap-2">
              <button 
                className="p-2 border bg-yellow-500 text-white cursor-pointer rounded" 
                onClick={() => completeTask(todo.id, todo.isCompleted)}
              >
                {todo.isCompleted ? "Undo" : "Complete Task"}
              </button>
              <button 
                className="p-2 border bg-red-500 text-white cursor-pointer rounded" 
                onClick={() => deleteTask(todo.id)}
              >
                Delete Task
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
