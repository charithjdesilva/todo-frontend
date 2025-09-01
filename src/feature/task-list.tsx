import React, { useEffect, useState } from 'react';

import AppTaskCard from '../components/ui/app-task-card';
import AppForm from '../components/ui/app-form';

import type { TaskDTO } from '@/customTypes/task';

import { createTask, get5mostRecentTasks, markTaskCompleted } from '@/api/task-api';

const TaskList = () => {
  const [tasks, setTasks] = useState<TaskDTO[]>([]);

  useEffect(() => {
    get5mostRecentTasks().then(res => setTasks(res.data));
  }, []);

  const handleAdd = (taskData: Partial<TaskDTO>) => {
    if (!taskData.title?.trim() || !taskData.description?.trim()) return;
    
    createTask({title: taskData.title, 
      description: taskData.description,})
      .then(res => setTasks(prev => [res.data, ...prev].slice(0, 5))
    );
  };

  const handleComplete = async (id: number) => {
  try {
    await markTaskCompleted(id);
    const res = await get5mostRecentTasks();
    setTasks(res.data);
  } catch (error) {
    console.error("Error updating task:", error);
  }
};

  return (
    <div className="flex flex-col md:flex-row h-min-screen">
      <div className="flex flex-col flex-[1] md:flex-[4] px-4 md:px-8 pt-8 md:pt-20 md:border-r-2  border-gray-300">
        <AppForm addTask={handleAdd} />
      </div>
      
      <div className="flex flex-col flex-[1] md:flex-[8] px-4 md:px-8 py-4 md:pt-20 gap-8">
        {tasks.map((task: TaskDTO) => (
          <AppTaskCard
            key={task.id}
            taskTitle={task.title}
            taskDescription={task.description}
            completeTask={() => handleComplete(task.id!)}
          />
        ))}
      </div>
    </div>
  )
}

export default TaskList;