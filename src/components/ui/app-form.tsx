import { useState } from "react";
import { AppInput } from "./app-input";
import { AppTextarea } from "./app-textarea";
import { AppButton } from "./app-button";
import { AppText } from "./app-text";

const AppForm = () => {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");

  return (
    <form>
      <div className="mb-4">
        <AppText alignment="left">Add a Task</AppText>
      </div>
      <div className="mb-4">
        <AppInput
          type="text" 
          value={task}
          placeholder="Title"
          onChange={(e) => setTask(e.target.value)}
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
        <AppButton>Add</AppButton>
      </div>
    </form>
  )
}

export default AppForm;