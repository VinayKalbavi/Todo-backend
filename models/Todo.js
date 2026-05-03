const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  text: String,
  done: {
    type: Boolean,
    default: false
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User"
  }
});


module.exports = mongoose.model("Todo", todoSchema);

