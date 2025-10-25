import mongoose, { Schema } from 'mongoose';

export interface IFeedback {
  title?: string;
  message: string;
  user?: mongoose.Types.ObjectId;
  rating?: number;
  resolved?: boolean;
}

const FeedbackSchema = new Schema<IFeedback>({
  title: String,
  message: { type: String, required: true },
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  rating: Number,
  resolved: { type: Boolean, default: false },
}, { timestamps: true });

const Feedback = (mongoose.models.Feedback as mongoose.Model<IFeedback>) || mongoose.model('Feedback', FeedbackSchema);
export default Feedback;
