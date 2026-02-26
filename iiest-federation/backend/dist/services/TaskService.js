"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const Task_1 = __importDefault(require("../models/Task"));
const TaskFactory_1 = require("../patterns/Factory/TaskFactory");
const PriorityQueue_1 = require("../patterns/Collections/PriorityQueue");
class TaskService {
    // Creates a task dynamically using the Abstract Factory Pattern
    static createTask(title, description, priorityLevel, userId) {
        return __awaiter(this, void 0, void 0, function* () {
            let factory;
            switch (priorityLevel.toLowerCase()) {
                case 'high':
                    factory = new TaskFactory_1.HighPriorityTaskFactory();
                    break;
                case 'medium':
                    factory = new TaskFactory_1.MediumPriorityTaskFactory();
                    break;
                case 'low':
                default:
                    factory = new TaskFactory_1.LowPriorityTaskFactory();
                    break;
            }
            // Factory creates the data structure embedding the correct Strategy
            const taskData = factory.createTask(title, description, userId);
            const newTask = new Task_1.default({
                title: taskData.title,
                description: taskData.description,
                priorityScore: taskData.priorityScore,
                priorityLabel: taskData.strategy.getPriorityLabel(),
                dueDate: taskData.dueDate,
                user: taskData.userId
            });
            return yield newTask.save();
        });
    }
    // Uses custom Collection Framework (Priority Queue) to natively sort by Strategy Score
    static getTasksForUser(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            const tasks = yield Task_1.default.find({ user: userId });
            const pq = new PriorityQueue_1.PriorityQueue();
            tasks.forEach(task => {
                pq.enqueue({
                    priorityScore: task.priorityScore,
                    task: task
                });
            });
            // Extract naturally sorted items
            const sortedTasks = [];
            while (!pq.isEmpty()) {
                const item = pq.dequeue();
                if (item) {
                    sortedTasks.push(item.task);
                }
            }
            return sortedTasks;
        });
    }
    static updateTask(taskId, userId, updateData) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield Task_1.default.findOneAndUpdate({ _id: taskId, user: userId }, updateData, { new: true });
        });
    }
    static deleteTask(taskId, userId) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield Task_1.default.deleteOne({ _id: taskId, user: userId });
            return result.deletedCount === 1;
        });
    }
}
exports.TaskService = TaskService;
