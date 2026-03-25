const Task = require("../models/task.model.js");

async function getAllTasks(req, res) {
	try {
		const tasks = await Task.find();
		res
			.status(200)
			.json({ message: "Task retrieved successfully", data: tasks });
	} catch (error) {
		console.log(`Error: ${error}`);
	}
}

async function getOneTask(req, res) {
	const id = req.params.id;
	try {
		const task = await Task.findById(id);
		res.status(200).json({ message: `Returned task no: ${id}`, data: task });
	} catch (error) {
		console.log(`Error: ${error}`);
	}
}

async function createNewTask(req, res) {
	try {
		const task = new Task({
			title: req.body.title,
			description: req.body.description,
			status: req.body.status,
			priority: req.body.priority,
		});

		await task.save();
		res
			.status(201)
			.json({ message: "New task created successfully", data: task });
	} catch (error) {
		console.log(`Error: ${error}`);
	}
}

async function editTask(req, res) {
	const id = req.params.id;
	if (!req.body) {
		res.status(400).json({ message: "Data to update can not be empty!" });
	}
	try {
		const taskToUpdate = await Task.findByIdAndUpdate(id, req.body, {
			useFindAndModify: true,
		});
		res.status(200).json({
			message: `Task no: ${id}, updated successfully`,
			data: taskToUpdate,
		});
	} catch (error) {
		console.log(`Error: ${error}`);
	}
}

async function deleteTask(req, res) {
	const id = req.params.id;
	try {
		const deletedTask = await Task.findByIdAndDelete(id);
		res.status(200).json({
			message: `Task no: ${id} deleted successfully`,
			data: deletedTask,
		});
	} catch (error) {
		console.log(`Error: ${error}`);
	}
}

module.exports = {
	getAllTasks,
	getOneTask,
	createNewTask,
	editTask,
	deleteTask,
};
