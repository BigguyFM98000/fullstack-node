require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const router = require("./routes/task.router.js");
const authRoutes = require("./routes/user.router.js");
const PORT = process.env.PORT;

mongoose
	.connect(process.env.Conn_String)
	.then(() => {
		console.log("Connected to Mongodb");
	})
	.catch((error) => {
		console.log(`Error: ${error}`);
		process.exit();
	});

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
	res.send("Hello World!");
});

app.use("/tasks", router);
app.use("/auth", authRoutes);

app.listen(PORT, () => {
	console.log(`Server listening at http://localhost:${PORT}`);
});
