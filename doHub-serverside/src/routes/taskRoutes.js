const express = require('express');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
  startTimer,
  stopTimer,
  clearAllTasks,
} = require('../controllers/taskController');
const {
  validateTask,
  validateTaskPartial,
  validateTaskFilters,
  validateIdParam,
  handleValidationErrors,
} = require('../middleware/validation');

const router = express.Router();

// All routes are prefixed with /api/tasks

// GET /api/tasks - Get all tasks with filtering
router.get(
  '/',
  validateTaskFilters,
  handleValidationErrors,
  getTasks
);

// GET /api/tasks/stats - Get task statistics
router.get(
  '/stats',
  getTaskStats
);

// GET /api/tasks/:id - Get single task
router.get(
  '/:id',
  validateIdParam,
  handleValidationErrors,
  getTask
);

// POST /api/tasks - Create new task
router.post(
  '/',
  validateTask,
  handleValidationErrors,
  createTask
);

// PUT /api/tasks/:id - Update task
router.put(
  '/:id',
  validateIdParam,
  validateTaskPartial,
  handleValidationErrors,
  updateTask
);

// DELETE /api/tasks/:id - Delete task
router.delete(
  '/:id',
  validateIdParam,
  handleValidationErrors,
  deleteTask
);

// POST /api/tasks/:id/timer/start - Start task timer
router.post(
  '/:id/timer/start',
  validateIdParam,
  handleValidationErrors,
  startTimer
);

// POST /api/tasks/:id/timer/stop - Stop task timer
router.post(
  '/:id/timer/stop',
  validateIdParam,
  handleValidationErrors,
  stopTimer
);

// DELETE /api/tasks - Clear all tasks (development only)
router.delete(
  '/',
  clearAllTasks
);

module.exports = router;