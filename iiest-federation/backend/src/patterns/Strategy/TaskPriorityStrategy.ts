export interface ITaskPriorityStrategy {
    getPriorityScore(): number;
    getPriorityLabel(): string;
    calculateDueDate(creationDate: Date): Date;
}

export class HighPriorityStrategy implements ITaskPriorityStrategy {
    getPriorityScore(): number {
        return 1; // 1 is highest priority
    }

    getPriorityLabel(): string {
        return 'High';
    }

    calculateDueDate(creationDate: Date): Date {
        // Due in 1 day
        return new Date(creationDate.getTime() + 1 * 24 * 60 * 60 * 1000);
    }
}

export class MediumPriorityStrategy implements ITaskPriorityStrategy {
    getPriorityScore(): number {
        return 2; // Medium priority
    }

    getPriorityLabel(): string {
        return 'Medium';
    }

    calculateDueDate(creationDate: Date): Date {
        // Due in 3 days
        return new Date(creationDate.getTime() + 3 * 24 * 60 * 60 * 1000);
    }
}

export class LowPriorityStrategy implements ITaskPriorityStrategy {
    getPriorityScore(): number {
        return 3; // Lowest priority
    }

    getPriorityLabel(): string {
        return 'Low';
    }

    calculateDueDate(creationDate: Date): Date {
        // Due in 7 days
        return new Date(creationDate.getTime() + 7 * 24 * 60 * 60 * 1000);
    }
}
