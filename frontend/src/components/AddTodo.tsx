import { Field, Formik,Form, ErrorMessage, type FormikHelpers } from 'formik'

import { AddTodoValidation, type AddTodo } from '../validations/Todo'
import LoadingButton from './LoadingButton'
import { toast } from 'react-toastify'
import { todoApi } from '../lib/api/todoApi'
import { useTodo } from '../context/TodoContext'

const AddTodo = () => {
    const {refetch} = useTodo()

    const initialValues :AddTodo ={
        title:'',
        description:''
    }
    const onSubmitHandler = async(todo:AddTodo,helpers:FormikHelpers<AddTodo>)=>{
        try{

         const response =  await todoApi.create(todo)
         toast.success(response)
            helpers.resetForm()
            refetch()

        }catch(e:any){

            toast.error(e.message)


        }
    }


  return (
    <>
           <Formik onSubmit={onSubmitHandler} validationSchema={AddTodoValidation} initialValues={initialValues}>
             <Form className="py-5 px-2">
            <div className="mb-1">
                <label htmlFor="title">Title</label>
                <Field name='title' type="text" className="w-full py-2 px-2 rounded-md outline-none border-1 border-zinc-200" placeholder="Enter Todo Title" />
                <ErrorMessage name='title' component={'p'} className='text-red-500' />
            </div>

  <div className="mb-1">
                <label htmlFor="description">Description</label>
                <Field as="textarea" name='description' type="text" className="w-full py-2 px-2 rounded-md outline-none border-1 border-zinc-200" placeholder="Enter Todo Description" />
                <ErrorMessage name='description' component={'p'} className='text-red-500' />
            </div>
            <div className="mb-1">
        <LoadingButton type="submit" children='Submit'/>
            </div>
 


            </Form>
           </Formik>
    </>
  )
}

export default AddTodo