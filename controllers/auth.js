const User = require("../models/user.model.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { createJWT } = require("./jwt_token");
require("dotenv").config();

exports.signin = async (req, res) => {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email }).select("email password");

		if (!user) {
			return res.status(404).json({ errors: [{ user: "User not found" }] });
		}

		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch) {
			return res
				.status(400)
				.json({ errors: [{ password: "Incorrect password" }] });
		}

		const accessToken = createJWT(user.email, user._id, 3600);
		return res.status(200).json({
			success: true,
			token: accessToken,
			message: user,
		});
	} catch (err) {
		console.error(err);
		return res
			.status(500)
			.json({ errors: [{ error: "Internal server error" }] });
	}
};

exports.signup = async (req, res, next) => {
	try {
		const { firstname, lastname, email, password } = req.body;
		const existingUser = await User.findOne({ email });

		if (existingUser) {
			return res
				.status(422)
				.json({ errors: [{ user: "Email already exists" }] });
		}

		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		const newUser = new User({
			firstname,
			lastname,
			email,
			password: hashedPassword,
		});

		const savedUser = await newUser.save();
		return res.status(200).json({ success: true, result: savedUser });
	} catch (err) {
		console.error(err);
		return res
			.status(500)
			.json({ errors: [{ error: "Internal server error" }] });
	}
};
