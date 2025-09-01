import { useState } from "react";
import { AppInput } from "./app-input";
import { AppTextarea } from "./app-textarea";
import { AppButton } from "./app-button";
import { AppText } from "./app-text";
import type { TaskDTO } from "@/customTypes/task";

interface AppFormProps {
  addTask?: (task: Partial<TaskDTO>) => void; 
}

const AppForm = ({addTask}: AppFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAddClick = () => {
    if (!title.trim()) return;
    addTask?.({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <form>
      <div className="mb-4">
        <AppText alignment="left">Add a Task</AppText>
      </div>
      <div className="mb-4">
        <AppInput
          type="text" 
          value={title}
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <AppTextarea
          rows={5}
          value={description}
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="flex justify-end">
        <AppButton onClick={handleAddClick}>Add</AppButton>
      </div>
    </form>
  )
}

export default AppForm;