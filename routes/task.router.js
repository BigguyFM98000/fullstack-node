const express = require("express");
const router = express.Router();
const {
	getAllTasks,
	getOneTask,
	createNewTask,
	editTask,
	deleteTask,
} = require("../controllers/tasks.controller.js");

router.get("/", getAllTasks);
router.get("/:id", getOneTask);
router.post("/", createNewTask);
router.put("/:id", editTask);
router.delete("/:id", deleteTask);

module.exports = router;
