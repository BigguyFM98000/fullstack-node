var { Schema, model } = require("mongoose");

const taskSchema = new Schema(
	{
		title: {
			type: String,
			required: [true, "Task title is required"],
			trim: true,
			maxlength: [100, "Task title cannot be more than 100 characters"],
		},
		description: {
			type: String,
			required: [true, "Task description is required"],
			trim: true,
			maxlength: [500, "Task description cannot be more than 500 characters"],
		},
		status: {
			type: String,
			required: [true, "Task status is required"],
			trim: true,
			enum: ["incomplete", "started", "complete"],
		},
		priority: {
			type: String,
			required: [true, "Task priority is required"],
			trim: true,
			enum: ["low", "normal", "high"],
		},
		user: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
	},
	{ timestamps: true }
);

const Task = model("Task", taskSchema);
module.exports = Task;
