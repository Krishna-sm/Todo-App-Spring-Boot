import * as yup from 'yup'
export const AddTodoValidation =  yup.object({
    title: yup.string().required("Title is Required"),
    description: yup.string().required("Description is Required")
})

export const UpdateTodoValidation =  AddTodoValidation.shape({
    isComplete: yup.boolean().default(false)
})


export type AddTodo = yup.InferType<typeof AddTodoValidation>



export type  UpdateTodo  = yup.InferType<typeof UpdateTodoValidation>

export interface Todo extends AddTodo{

    id:number
    isComplete:boolean

} 