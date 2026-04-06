import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    todo: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: false // optional: default to false if not provided
    }
}, { timestamps: true }); // optional: adds createdAt & updatedAt

// create and export the model
const Todo = mongoose.model("Todo", todoSchema);

export default Todo;