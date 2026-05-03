const Todo = require("../models/Todo");

const getTodos = async (req, res) => {
  try{
    const todos = await Todo.find({ userId: req.user.id});
    res.json(todos)
  }catch(err){
    res.status(500).json({message: "Server error"})
  }

};

const addTodo = async (req, res) => {
  try{
    if(!req.body.text){
      return res.status(400).json({message: "Text is required"})
    }
  
    const newTodo = new Todo({
      text: req.body.text,
      userId: req.user.id,
      done: false
    });

  
    console.log("Req user", req.user);
  
    await newTodo.save();
    res.json(newTodo);

  } catch(err){
    res.status(500).json({message: "Server error"})
  }

 
};

const toggleTodo = async (req, res) => {
  try{
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.user.id
    });
    todo.done= !todo.done;
    await todo.save();
  
      res.json(todo);
  }catch(err){
    res.status(500).json({message: "Server error"})
  }


}

const deleteTodo = async (req, res) => {
  try{
    await 
    Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
 
   res.json({message: "deleted"})
  }catch(err){
    res.status(500).json({message: "Server error"})
  }

}

const editTodo = async(req, res) => {
  try{
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if(!todo) {
      return res.status(404).json({message: "Todo not found"});
    }
  
    todo.text = req.body.text;
    await todo.save();
  
    res.json(todo);
  }catch(err){
    res.status(500).json({message: "Server error"})
  }

}

module.exports = { getTodos, addTodo, deleteTodo, toggleTodo, editTodo}