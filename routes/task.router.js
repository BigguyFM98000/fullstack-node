const express = require("express");
const router = express.Router();
const {
	getAllTasks,
	getOneTask,
	createNewTask,
	editTask,
	deleteTask,
} = require("../controllers/tasks.controller.js");

router.get("/tasks", getAllTasks);
router.get("/tasks/:id", getOneTask);
router.post("/tasks", createNewTask);
router.put("/tasks/:id", editTask);
router.delete("/tasks/:id", deleteTask);

module.exports = router;
