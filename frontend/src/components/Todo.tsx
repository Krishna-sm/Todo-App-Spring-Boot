import React, { useState } from 'react'
import {   BiTrash } from 'react-icons/bi'
import LoadingButton from './LoadingButton'
import  { type Todo  as TodoData} from '../validations/Todo'
import { useTodo } from '../context/TodoContext'
import { todoApi } from '../lib/api/todoApi'
import { toast } from 'react-toastify'
import UpdateTodoDialog from './UpdateTodoDialog'
// import type { Todo } from '../validations/Todo'
        import { Switch } from '@headlessui/react'

const Todo = (
  {todo}:{
    todo:TodoData
  }
) => {

  const {refetch} = useTodo()
   

  const deleteTodo=async()=>{
     const response =  await todoApi.deleteTodo(todo.id)
      refetch()
      toast.success(response)
  }

  const toggleTodo=async()=>{
     const response =  await todoApi.toggleTodo(todo.id)
      refetch()
      toast.success(response)
  }

  return (
    <div className='w-full py-4 px-2 rounded-md border '>
        <p className={`text-xl ${todo.isComplete?"line-through":""}`}>{todo.title}</p>
        <p className="text-sm">{todo.description}</p>
        <div className="flex items-center gap-x-3 py-2">
          <LoadingButton onClick={deleteTodo} className="p-2 bg-red-500 text-red-100 rounded-md">
            <BiTrash/>
        </LoadingButton>

        <UpdateTodoDialog todo={todo} id={todo.id} />

        <Switch
      checked={todo.isComplete}
      onChange={()=>toggleTodo()}
      className="group relative flex h-7 w-14 cursor-pointer rounded-full bg-black p-1 ease-in-out focus:not-data-focus:outline-none data-checked:bg-black data-focus:outline data-focus:outline-white"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none inline-block size-5 translate-x-0 rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out group-data-checked:translate-x-7"
      />
    </Switch>
        </div>
    </div>
    
  )
}

export default Todo