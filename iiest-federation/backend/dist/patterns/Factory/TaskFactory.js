"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LowPriorityTaskFactory = exports.MediumPriorityTaskFactory = exports.HighPriorityTaskFactory = exports.TaskFactory = void 0;
const TaskPriorityStrategy_1 = require("../Strategy/TaskPriorityStrategy");
class TaskFactory {
}
exports.TaskFactory = TaskFactory;
class HighPriorityTaskFactory extends TaskFactory {
    createTask(title, description, userId) {
        const strategy = new TaskPriorityStrategy_1.HighPriorityStrategy();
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
exports.HighPriorityTaskFactory = HighPriorityTaskFactory;
class MediumPriorityTaskFactory extends TaskFactory {
    createTask(title, description, userId) {
        const strategy = new TaskPriorityStrategy_1.MediumPriorityStrategy();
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
exports.MediumPriorityTaskFactory = MediumPriorityTaskFactory;
class LowPriorityTaskFactory extends TaskFactory {
    createTask(title, description, userId) {
        const strategy = new TaskPriorityStrategy_1.LowPriorityStrategy();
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
exports.LowPriorityTaskFactory = LowPriorityTaskFactory;
