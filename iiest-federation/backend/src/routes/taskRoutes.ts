import { Router } from 'express';
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/TaskController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

// Protect all task routes with JWT authentication
router.use(authenticateToken);

router.get('/', getTasks);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
