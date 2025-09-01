import { AppText } from './app-text';
import { AppButton } from './app-button';

interface AppTaskCardProps {
  taskTitle: string;
  taskDescription: string;
  background?: string;
  completeTask?: () => void; 
}

const AppTaskCard = ({taskTitle, taskDescription, background="bg-gray-100", completeTask}: AppTaskCardProps) => {
  return (
    <div className={`flex flex-row justify-between border-2 border-gray-300 rounded-md mx-24 p-6 ${background} h-min-40`}>
        <div className='flex flex-col justify-between'>
            <AppText alignment="left">{taskTitle}</AppText>
            <p className='mt-4'>{taskDescription}</p>
        </div>
        <div className='flex flex-col ms-4 justify-end'>
            <AppButton className='mt-4' variant="outline" onClick={completeTask}>Done</AppButton>
        </div>
    </div>
  )
}

export default AppTaskCard;