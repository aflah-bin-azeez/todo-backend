import Todo from '../models/Todo.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getTodos = asyncHandler(async (req, res) => {
    const { page = 1, limit = 5 } = req.query;

    const todos = await Todo.find()
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

    const total = await Todo.countDocuments();
    res.json({ todos, totalPages: Math.ceil(total / limit), currentPage: page });
});

export const createTodo = asyncHandler(async (req, res) => {
    const { title, description } = req.body;
    if (!title) throw { status: 400, message: 'Title is required' };
    const todo = await Todo.create({ title, description });
    res.status(201).json(todo);
});

export const updateTodo = asyncHandler(async (req, res) => {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!todo) throw { status: 404, message: 'Todo not found' };
    res.json(todo);
});

export const deleteTodo = asyncHandler(async (req, res) => {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) throw { status: 404, message: 'Todo not found' };
    res.json({ message: 'Todo deleted successfully' });
});
