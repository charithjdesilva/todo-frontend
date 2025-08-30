import React from 'react'
import AppTaskCard from '../ui/app-task-card'
import AppForm from '../ui/app-form'

const Todo = () => {
  return (
    <div className="flex flex-col md:flex-row h-min-screen">
      <div className="flex flex-col flex-[1] md:flex-[4] px-4 md:px-8 pt-8 md:pt-20 md:border-r-2  border-gray-300">
        <AppForm />
      </div>
      
      <div className="flex flex-col flex-[1] md:flex-[8] px-4 md:px-8 py-4 md:pt-20 gap-8">
        <AppTaskCard taskTitle={"Task Title"} taskDescription={"asdasfas ffasf asf dfdsfaf asfasfas fasf"}/>
        <AppTaskCard taskTitle={"Task Title"} taskDescription={"asdasfas ffasf asf dfdsfaf asfasfas fasf"}/>
        <AppTaskCard taskTitle={"Task Title"} taskDescription={"asdasfas ffasf asf dfdsfaf asfasfas fasf"}/>
        <AppTaskCard taskTitle={"Task Title"} taskDescription={"asdasfas ffasf asf dfdsfaf asfasfas fasf"}/>
        <AppTaskCard taskTitle={"Task Title"} taskDescription={"asdasfas ffasf asf dfdsfaf asfasfas fasf"}/>
      </div>
    </div>
  )
}

export default Todo