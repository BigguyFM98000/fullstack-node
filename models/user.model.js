const { Schema, model } = require("mongoose");

const userSchema = new Schema(
	{
		firstname: {
			type: String,
			required: [true, "Firstname is required"],
			trim: true,
			maxlength: [100, "Firstname cannot be more than 100 characters"],
		},
		lastname: {
			type: String,
			required: [true, "Lastname is required"],
			trim: true,
			maxlength: [100, "Lastname cannot be more than 100 characters"],
		},
		email: {
			type: String,
			required: [true, "Email is required"],
			unique: true,
			lowercase: true,
			validate: {
				validator: function (email) {
					return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
				},
			},
		},
		password: {
			type: String,
			required: [true, "Password is required"],
		},
	},
	{ timestamps: true }
);

const User = model("User", userSchema);
module.exports = User;
