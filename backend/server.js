const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // 👈 parses JSON bodies

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/todos")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("mongodb connection error",err));

// Schema & Model
const TodoSchema = new mongoose.Schema({
  text: { type: String, required: true },
  done: { type: Boolean, default: false },
});
const Todo = mongoose.model("Todo", TodoSchema);

// Routes
app.get("/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

app.post("/todos", async (req, res) => {
  console.log("Request body:", req.body); // debug
  if (!req.body.text) {
    return res.status(400).json({ error: "Text is required" });
  }
  const todo = new Todo({ text: req.body.text, done: false });
  await todo.save();
  res.json(todo);
});

app.put("/todos/:id", async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(todo);
});

app.delete("/todos/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
