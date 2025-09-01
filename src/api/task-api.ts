import type { TaskDTO } from "@/customTypes/task";
import api from "./api";

export const get5mostRecentTasks = () =>
    api.get<TaskDTO[]>("/tasks");

export const createTask = (taskData: TaskDTO) =>
    api.post<TaskDTO>("/tasks", taskData);

export const markTaskCompleted = (id: number) =>
    api.patch<TaskDTO>(`/tasks/${id}`);