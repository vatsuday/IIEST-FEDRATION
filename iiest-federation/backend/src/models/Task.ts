import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ITask extends Document {
    title: string;
    description: string;
    priorityScore: number;
    priorityLabel: string;
    dueDate: Date;
    status: 'Created' | 'In Progress' | 'Completed';
    user: Types.ObjectId;
}

const TaskSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    priorityScore: { type: Number, required: true },
    priorityLabel: { type: String, required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['Created', 'In Progress', 'Completed'], default: 'Created' },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, {
    timestamps: true
});

export default mongoose.model<ITask>('Task', TaskSchema);
