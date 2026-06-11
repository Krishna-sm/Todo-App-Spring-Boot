import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Todo } from "../validations/Todo";
import { todoApi } from "../lib/api/todoApi";


interface ITodoContext{
    todos: Todo[],
    refetch():void
}

export const TodoContext = createContext<ITodoContext>({
    todos:[],
    refetch(){}
})


export const useTodo = () => useContext(TodoContext)


export const TodoContextProvider = ({children}:{children:ReactNode})=>{

    const [todos,setTodos] = useState<Todo[]>([])
    const fetchTodos = async()=>{
        const response = await todoApi.getAll()
        setTodos(response)
    }
    const refetch=async()=>{
      await  fetchTodos()
    }

    useEffect(()=>{
        fetchTodos()
    },[])

    return (
        <>
                <TodoContext.Provider value={{todos,refetch}}>
                    {children}
                </TodoContext.Provider>
        </>
    )
}