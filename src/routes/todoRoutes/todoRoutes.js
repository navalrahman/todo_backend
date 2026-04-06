import express from 'express';
import { addTodo, getTodo, deleteToDo, updateTodo } from '../../contoller/todoController/todoController.js';

const route = express.Router();

route.post('/add', addTodo);
route.get('/get', getTodo);
route.delete('/delete/:id', deleteToDo);
route.patch('/update/:id', updateTodo)

export default route;
