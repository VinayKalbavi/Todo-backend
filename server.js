require("dotenv").config();
const express = require("express");
const cors = require("cors");

const todoRoutes = require("./routes/todoRoutes")

const app = express()

// app.get("/test", (req, res) => {
//   console.log("TEST ROUTE HIT");
//   res.send("Backend working");
// });

app.use(cors({
  origin: "*"
}));
app.use(express.json());

// Database
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
.then(() => 
{
  console.log("MongoDB connected");

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, ()=> {
    console.log("Server Running");
  })

//   app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });
})
.catch(err => console.log(err));

app.use("/todos", todoRoutes);

const authRoutes = require("./routes/authRoutes");

app.use("/auth" , authRoutes)


// const todoSchema = new mongoose.Schema({
//   text: String,
//   done: Boolean
// })

// const Todo = mongoose.model("Todo", todoSchema)

// app.get("/", (req, res) => {
//   res.send("Backend is running");
// });



// app.get("/todos", async (req, res) => {
//   const todos = await Todo.find();
//   res.json(todos)
// })

// app.post("/todos", async (req, res) => {
//   const newTodo = new Todo({
//     text: req.body.text,
//     done: false
//   });

//   await newTodo.save();
//   res.json(newTodo);
// })

// app.put("/todos/:id", async (req, res) => {

//   const todo = await Todo.findById(req.params.id);
//   todo.done= !todo.done;
//   await todo.save();

//     res.json(todo);
// })

// app.delete("/todos/:id", async (req, res) => {
//    await 
//    Todo.findByIdAndDelete(req.params.id);

//   res.json({message: "deleted"})
// })
