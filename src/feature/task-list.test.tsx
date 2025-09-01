import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskList from './task-list';
import * as taskApi from '@/api/task-api';
import type { TaskDTO } from "@/customTypes/task";

jest.mock('@/api/task-api');

const mockedTasks: TaskDTO[] = [
  { id: 1, title: 'Task 1', description: 'Desc 1', completed: false },
  { id: 2, title: 'Task 2', description: 'Desc 2', completed: false },
];

describe('Task list ui test with api functionality', () => {
    beforeEach(() => {
        jest.resetAllMocks();
        (taskApi.get5mostRecentTasks as jest.Mock).mockResolvedValue({ data: mockedTasks });
        (taskApi.createTask as jest.Mock).mockImplementation(async (taskData: Partial<TaskDTO>) => ({
        data: { ...taskData, id: 3, completed: false },
        }));
        (taskApi.markTaskCompleted as jest.Mock).mockResolvedValue({});
    });

    test('renders tasks fetched from API', async () => {
        render(<TaskList />);
        await waitFor(() => {
            expect(screen.getByText('Task 1')).toBeInTheDocument();
            expect(screen.getByText('Task 2')).toBeInTheDocument();
        });
    });

    test('adds a new task and limits to 5 tasks', async () => {
        render(<TaskList />);
        
        await waitFor(() => {
            expect(screen.getByText("Task 1")).toBeInTheDocument();
            expect(screen.getByText("Task 2")).toBeInTheDocument();
        });

        const titleInput = screen.getByPlaceholderText("Title");
        const descriptionInput = screen.getByPlaceholderText("Description");
        const addButton = screen.getByRole("button", { name: /Add/i });

        await userEvent.type(titleInput, "New Task");
        await userEvent.type(descriptionInput, "New Desc");
        await userEvent.click(addButton);

        await waitFor(() => {
            expect(screen.getByText('New Task')).toBeInTheDocument();
            expect(screen.getAllByText(/Task/).length).toBeLessThanOrEqual(5);
        });
    });

    test('marks a task as completed', async () => {
        render(<TaskList />);
        await waitFor(() => {
        expect(screen.getByText('Task 1')).toBeInTheDocument();
        });

        const doneButtons = screen.getAllByRole('button', { name: /Done/i });
        await userEvent.click(doneButtons[0]);

        await waitFor(() => {
        expect(taskApi.markTaskCompleted).toHaveBeenCalledWith(1);
        expect(taskApi.get5mostRecentTasks).toHaveBeenCalledTimes(2);
        });
    });
});