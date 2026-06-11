import React from 'react'
import { useTodo } from '../context/TodoContext'
import Todo from './Todo'

const AllTodo = () => {

   const {todos} = useTodo()

  return (
    <>
    
        <section className="grid  gap-x-3 gap-y-2 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-3">
            {
              todos.length>0 ?  todos.map((todo,i)=>{
                    return <Todo todo={todo} key={i} />
                }):
                 <>
                    <p>No Todo Found</p>
                 </>
            }
        </section>
    </>
  )
}

export default AllTodo