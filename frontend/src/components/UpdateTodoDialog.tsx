import LoadingButton from './LoadingButton'
import { BiEdit } from 'react-icons/bi'
import {  Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useState } from 'react'
import { CgClose } from 'react-icons/cg'
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from 'formik'
import { UpdateTodoValidation, type Todo, type UpdateTodo } from '../validations/Todo'
import { useTodo } from '../context/TodoContext'
import { toast } from 'react-toastify'
import { todoApi } from '../lib/api/todoApi'


interface  IUpdateTodoDialog{
  id: number
  todo:Todo
}

const UpdateTodoDialog = ({id,todo}:IUpdateTodoDialog) => {


   const [isOpen, setIsOpen] = useState(false)

   const {refetch} = useTodo()

  function open() {
    setIsOpen(true)
  }

  function close() {
    setIsOpen(false)
  }

  const initialValues:UpdateTodo ={
    title:todo.title,
    description:todo.description,
    isComplete:todo.isComplete ??false
  }

  const onSubmitHandler = async(e:UpdateTodo,helpers:FormikHelpers<UpdateTodo>)=>{
      try {
        const  response = await todoApi.updateTodo(id,e)
        toast.success(response)
        helpers.resetForm()
        refetch()
        close()
      } catch (error:any) {
        toast.error(error.message)
      }
  }



  return (
    <>
    
     <LoadingButton     onClick={open} className="p-2 bg-orange-500 text-orange-100 rounded-md">
            <BiEdit/>
        </LoadingButton>


  <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close}>
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-start justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white border p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle as="div" className="text-base/7 font-medium flex items-center justify-between border-b pb-2 ">

                <p>Update Todo</p>
                
                <button className="p-2 border rounded-full">
                  <CgClose/>
                </button>

              </DialogTitle>
             

              <Formik
              initialValues={initialValues}
              onSubmit={onSubmitHandler}
              validationSchema={UpdateTodoValidation} 
              >
                  {({setFieldValue,values})=>(
                    <Form>
                  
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
                <label htmlFor="isComplete" className='flex items-center justify-start gap-x-2'>
                <input id={"isComplete"} type="checkbox"  checked={values.isComplete}  onClick={()=>{
                  setFieldValue('isComplete',!values.isComplete)
                }}  />
            Status
                </label>
              
            </div>



            <div className="mb-1">
        <LoadingButton type="submit" children='Submit'/>
            </div>
 
                  

                </Form>
                  )}


              </Formik>

             
            </DialogPanel>
          </div>
        </div>
      </Dialog>

    
    </>
  )
}

export default UpdateTodoDialog