const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth")

const {
  getTodos, 
  addTodo,
  deleteTodo,
  toggleTodo,
  editTodo
} = require("../controllers/todoController");

router.get("/", auth, getTodos);
router.post("/", auth, addTodo);
router.delete("/:id",auth, deleteTodo);
router.put("/:id/toggle", auth, toggleTodo);
router.put("/:id/edit", auth, editTodo);

module.exports = router;