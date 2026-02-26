import {
    ITaskPriorityStrategy,
    HighPriorityStrategy,
    MediumPriorityStrategy,
    LowPriorityStrategy
} from '../Strategy/TaskPriorityStrategy';

export interface ITaskData {
    title: string;
    description: string;
    userId: string;
    strategy: ITaskPriorityStrategy;
    priorityScore: number;
    dueDate: Date;
}

export abstract class TaskFactory {
    // Abstract Factory Method
    abstract createTask(title: string, description: string, userId: string): ITaskData;
}

export class HighPriorityTaskFactory extends TaskFactory {
    createTask(title: string, description: string, userId: string): ITaskData {
        const strategy = new HighPriorityStrategy();
        const creationDate = new Date();

        return {
            title,
            description,
            userId,
            strategy,
            priorityScore: strategy.getPriorityScore(),
            dueDate: strategy.calculateDueDate(creationDate)
        };
    }
}

export class MediumPriorityTaskFactory extends TaskFactory {
    createTask(title: string, description: string, userId: string): ITaskData {
        const strategy = new MediumPriorityStrategy();
        const creationDate = new Date();

        return {
            title,
            description,
            userId,
            strategy,
            priorityScore: strategy.getPriorityScore(),
            dueDate: strategy.calculateDueDate(creationDate)
        };
    }
}

export class LowPriorityTaskFactory extends TaskFactory {
    createTask(title: string, description: string, userId: string): ITaskData {
        const strategy = new LowPriorityStrategy();
        const creationDate = new Date();

        return {
            title,
            description,
            userId,
            strategy,
            priorityScore: strategy.getPriorityScore(),
            dueDate: strategy.calculateDueDate(creationDate)
        };
    }
}
