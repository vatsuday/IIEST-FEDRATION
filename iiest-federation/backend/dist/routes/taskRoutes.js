"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const TaskController_1 = require("../controllers/TaskController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
// Protect all task routes with JWT authentication
router.use(authMiddleware_1.authenticateToken);
router.get('/', TaskController_1.getTasks);
router.post('/', TaskController_1.createTask);
router.put('/:id', TaskController_1.updateTask);
router.delete('/:id', TaskController_1.deleteTask);
exports.default = router;
