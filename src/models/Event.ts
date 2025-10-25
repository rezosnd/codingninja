import mongoose, { Schema } from 'mongoose';

export interface IEvent {
  title: string;
  description?: string;
  location?: string;
  startAt: Date;
  endAt?: Date;
  organizer?: mongoose.Types.ObjectId;
  tags?: string[];
  published?: boolean;
}

const EventSchema = new Schema<IEvent>({
  title: { type: String, required: true },
  description: String,
  location: String,
  startAt: { type: Date, required: true },
  endAt: Date,
  organizer: { type: Schema.Types.ObjectId, ref: 'User' },
  tags: [String],
  published: { type: Boolean, default: false },
}, { timestamps: true });

const Event = (mongoose.models.Event as mongoose.Model<IEvent>) || mongoose.model('Event', EventSchema);
export default Event;
