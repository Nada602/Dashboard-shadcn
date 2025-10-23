import { fetchTasksData } from '@/api'
import React, { useState,useEffect } from 'react'
import {  SpinnerCustom } from '@/components/ui/Spinner'
export default function Dashboard() {

  const [loading,setloading]=useState(true)
  const [tasks,setTasks]=useState([])
useEffect(() => {
 
    const taskData= async()=>{
       try{
        setloading(true)
      const data= await fetchTasksData();
      setTasks(data);
      console.log(tasks)
        
    }catch(err){
        console.error("Error fetching users:", err);

  }finally{
    setloading(false)
  }

  }

  taskData();
  
}, [])

const statusData = {
  totalTasks: tasks.length,
  completedTasks: tasks.filter((task) => task.completed === true).length,
  pendingTasks: tasks.filter((task) => task.completed === false).length,
};

if(loading){
  return(
  
  <div className='w-full h-[600px] m-auto  flex flex-col justify-center items-center '>
  <SpinnerCustom />
  <h3 className='text-gray-600'>Please Wait</h3>
  </div>)
}


  return (
    <div>
<section >

</section>
     
     
    </div>
  )
}
