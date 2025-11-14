const express = require("express");
const morgan = require("morgan");
const Joi = require("joi");
const { v4: uuid } = require("uuid");
const { todos, subtasks } = require("./data");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const schema = joi.object({
	title: joi.string().min(1),
});

app.get("/", (req, res) => {
	res.json({ msg: "기본 페이지" });
});
app.get("/todos", (req, res) => {
	res.json({ todoList });
});

app.listen(3001, () => {
	console.log("To-Do-Server");
});
