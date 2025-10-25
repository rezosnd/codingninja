import mongoose, { Schema } from 'mongoose';

export interface IComplaint {
  title: string;
  description: string;
  type?: string;
  raisedBy?: mongoose.Types.ObjectId;
  status?: 'open' | 'in-progress' | 'resolved' | 'closed';
  comments?: { by: mongoose.Types.ObjectId; message: string; at: Date }[];
}

const ComplaintSchema = new Schema<IComplaint>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: String,
  raisedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['open', 'in-progress', 'resolved', 'closed'], default: 'open' },
  comments: [{ by: { type: Schema.Types.ObjectId, ref: 'User' }, message: String, at: Date }],
}, { timestamps: true });

const Complaint = (mongoose.models.Complaint as mongoose.Model<IComplaint>) || mongoose.model('Complaint', ComplaintSchema);
export default Complaint;
