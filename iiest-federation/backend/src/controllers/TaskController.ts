import { Request, Response } from 'express';
import { TaskService } from '../services/TaskService';
import { AuthRequest } from '../middleware/authMiddleware';

export const getTasks = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user.userId;
        // Uses Priority Queue pattern
        const tasks = await TaskService.getTasksForUser(userId);
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const createTask = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user.userId;
        const { title, description, priorityLevel, dueDate } = req.body;

        // Uses Abstract Factory Pattern
        const newTask = await TaskService.createTask(title, description, priorityLevel, userId, dueDate);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const updateTask = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user.userId;
        const id = req.params.id as string;
        const updateData = req.body;

        const updatedTask = await TaskService.updateTask(id, userId, updateData);
        if (!updatedTask) {
            res.status(404).json({ message: 'Task not found or unauthorized' });
            return;
        }

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const deleteTask = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user.userId;
        const id = req.params.id as string;

        const isDeleted = await TaskService.deleteTask(id, userId);
        if (!isDeleted) {
            res.status(404).json({ message: 'Task not found or unauthorized' });
            return;
        }

        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
