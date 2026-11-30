const express = require('express');
const router = express.Router();
const { createTask,getTask } = require('../Controllers/taskcontrollers');

router.post('/create', createTask);
router.get('/tasks', getTasks);
module.exports = router;