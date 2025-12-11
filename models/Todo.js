import mongoose from 'mongoose';

const TodoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ['Pending', 'In-Progress', 'Completed'], default: 'Pending' },
}, { timestamps: true });

export default mongoose.model('Todo', TodoSchema);
