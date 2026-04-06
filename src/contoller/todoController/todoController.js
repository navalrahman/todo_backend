import Todo from "../../model/todoModel/todoModel.js";


export const addTodo = async (req, res) => {
    try {
        const { todo, status } = req.body;

        const newTodo = await Todo.create({ todo, status });

        res.status(201).json({
            message: "Todo added successfully",
            todo: newTodo
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};


export const getTodo = async (req, res) => {
    try {
        const getAllTodo = await Todo.find();

        res.status(200).json({
            message: "Todos fetched successfully",
            todo: getAllTodo
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

export const deleteToDo = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTodo = await Todo.findByIdAndDelete(id);

        if (!deletedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.status(200).json({
            status: 'success',
            message: "Todo deleted successfully",
            todo: deletedTodo
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
}

export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        // normalize status field
        if (updateData.status !== undefined) {
            if (typeof updateData.status === 'boolean') {
                updateData.status = updateData.status;
            } else if (typeof updateData.status === 'string') {
                updateData.status = updateData.status.toLowerCase() === 'true';
            } else {
                updateData.status = false;
            }
        }

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            { $set: updateData },
            { runValidators: true, returnDocument: 'after' } // new Mongoose syntax
        );

        if (!updatedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.status(200).json({
            message: "Todo updated successfully",
            todo: updatedTodo
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
}