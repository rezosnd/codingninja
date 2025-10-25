import mongoose, { Schema, Model } from 'mongoose';

export interface ITodo {
  title: string;
  completed: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const TodoSchema = new Schema<ITodo>(
  {
    title: { type: String, required: true, trim: true },
    completed: { type: Boolean, required: true, default: false }
  },
  { timestamps: true }
);

const Todo: Model<ITodo> = mongoose.models.Todo || mongoose.model<ITodo>('Todo', TodoSchema);
export default Todo;
