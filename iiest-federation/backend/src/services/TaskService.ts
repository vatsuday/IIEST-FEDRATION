import Task, { ITask } from '../models/Task';
import {
    TaskFactory,
    HighPriorityTaskFactory,
    MediumPriorityTaskFactory,
    LowPriorityTaskFactory,
    ITaskData
} from '../patterns/Factory/TaskFactory';
import { PriorityQueue, IPriorityItem } from '../patterns/Collections/PriorityQueue';

interface ITaskQueueItem extends IPriorityItem {
    task: ITask;
}

export class TaskService {

    // Creates a task dynamically using the Abstract Factory Pattern
    public static async createTask(
        title: string,
        description: string,
        priorityLevel: string,
        userId: string,
        manualDueDate?: string
    ): Promise<ITask> {

        let factory: TaskFactory;

        switch (priorityLevel.toLowerCase()) {
            case 'high':
                factory = new HighPriorityTaskFactory();
                break;
            case 'medium':
                factory = new MediumPriorityTaskFactory();
                break;
            case 'low':
            default:
                factory = new LowPriorityTaskFactory();
                break;
        }

        // Factory creates the data structure embedding the correct Strategy
        const taskData: ITaskData = factory.createTask(title, description, userId);

        const newTask = new Task({
            title: taskData.title,
            description: taskData.description,
            priorityScore: taskData.priorityScore,
            priorityLabel: taskData.strategy.getPriorityLabel(),
            dueDate: manualDueDate ? new Date(manualDueDate) : taskData.dueDate,
            user: taskData.userId
        });

        return await newTask.save();
    }

    // Uses custom Collection Framework (Priority Queue) to natively sort by Strategy Score
    public static async getTasksForUser(userId: string): Promise<ITask[]> {
        const tasks = await Task.find({ user: userId });

        const pq = new PriorityQueue<ITaskQueueItem>();

        tasks.forEach(task => {
            pq.enqueue({
                priorityScore: task.priorityScore,
                task: task
            });
        });

        // Extract naturally sorted items
        const sortedTasks: ITask[] = [];
        while (!pq.isEmpty()) {
            const item = pq.dequeue();
            if (item) {
                sortedTasks.push(item.task);
            }
        }

        return sortedTasks;
    }

    public static async updateTask(taskId: string, userId: string, updateData: Partial<ITask>): Promise<ITask | null> {
        return await Task.findOneAndUpdate(
            { _id: taskId, user: userId },
            updateData,
            { new: true }
        );
    }

    public static async deleteTask(taskId: string, userId: string): Promise<boolean> {
        const result = await Task.deleteOne({ _id: taskId, user: userId });
        return result.deletedCount === 1;
    }
}
