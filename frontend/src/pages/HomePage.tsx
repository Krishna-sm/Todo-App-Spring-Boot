import React from 'react'
import AddTodo from '../components/AddTodo'
import AllTodo from '../components/AllTodo'

const HomePage = () => {
  return (
    <>
     <div className="container mx-auto">
       <AddTodo/>
      <AllTodo/>
     </div>
    
    </>
  )
}

export default HomePage