import { axiosClient } from "."
import type { AddTodo, Todo, UpdateTodo } from "../../validations/Todo"

interface ITodoApi{
    create(todo:AddTodo): Promise<string>
    getAll(): Promise<Todo[]>
    deleteTodo(id:number): Promise<string>
    updateTodo(id:number,todo:UpdateTodo) : Promise<string>
    toggleTodo(id:number) : Promise<string>
} 

export const todoApi :ITodoApi = {
       async create(todo:AddTodo){
               const response = await   axiosClient.post("/todos/",todo)
               const data = await response.data
               return data
        },

        async getAll() {
            const response = await   axiosClient.get("/todos/")
               const data = await response.data
               return data
        },

        async deleteTodo(id:number){
            const response = await   axiosClient.delete("/todos/"+id)
               const data = await response.data
               return data
        },
        async updateTodo(id:number,todo:UpdateTodo ){
             const response = await   axiosClient.put("/todos/"+id,todo)
               const data = await response.data
               return data
        },
       async toggleTodo(id) {
                const response = await   axiosClient.patch("/todos/"+id)
               const data = await response.data
               return data
        },


}