const express = require("express");
const router = express.Router();

const {
  getTodos, 
  addTodo,
  deleteTodo,
  toggleTodo,
  editTodo
} = require("../controllers/todoController");

router.get("/todos", getTodos);
router.post("/todos", addTodo);
router.delete("/todos/:id", deleteTodo);
router.put("/todos/:id/toggle", toggleTodo);
router.put("/todos/:id/edit", editTodo);

module.exports = router;