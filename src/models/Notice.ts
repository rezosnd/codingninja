import mongoose, { Schema } from 'mongoose';

export interface INotice {
  title: string;
  content: string;
  createdBy?: mongoose.Types.ObjectId;
  publishAt?: Date;
  pinned?: boolean;
}

const NoticeSchema = new Schema<INotice>({
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  publishAt: Date,
  pinned: { type: Boolean, default: false },
}, { timestamps: true });

const Notice = (mongoose.models.Notice as mongoose.Model<INotice>) || mongoose.model('Notice', NoticeSchema);
export default Notice;
