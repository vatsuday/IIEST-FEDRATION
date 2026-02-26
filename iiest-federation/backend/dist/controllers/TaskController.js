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
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.createTask = exports.getTasks = void 0;
const TaskService_1 = require("../services/TaskService");
const getTasks = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.user.userId;
        // Uses Priority Queue pattern
        const tasks = yield TaskService_1.TaskService.getTasksForUser(userId);
        res.status(200).json(tasks);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});
exports.getTasks = getTasks;
const createTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.user.userId;
        const { title, description, priorityLevel } = req.body;
        // Uses Abstract Factory Pattern
        const newTask = yield TaskService_1.TaskService.createTask(title, description, priorityLevel, userId);
        res.status(201).json(newTask);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});
exports.createTask = createTask;
const updateTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.user.userId;
        const id = req.params.id;
        const updateData = req.body;
        const updatedTask = yield TaskService_1.TaskService.updateTask(id, userId, updateData);
        if (!updatedTask) {
            res.status(404).json({ message: 'Task not found or unauthorized' });
            return;
        }
        res.status(200).json(updatedTask);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});
exports.updateTask = updateTask;
const deleteTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.user.userId;
        const id = req.params.id;
        const isDeleted = yield TaskService_1.TaskService.deleteTask(id, userId);
        if (!isDeleted) {
            res.status(404).json({ message: 'Task not found or unauthorized' });
            return;
        }
        res.status(200).json({ message: 'Task deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});
exports.deleteTask = deleteTask;
