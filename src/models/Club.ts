import mongoose, { Schema } from 'mongoose';

export interface IClub {
  name: string;
  description?: string;
  members?: mongoose.Types.ObjectId[];
  admins?: mongoose.Types.ObjectId[];
}

const ClubSchema = new Schema<IClub>({
  name: { type: String, required: true },
  description: String,
  members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  admins: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

const Club = (mongoose.models.Club as mongoose.Model<IClub>) || mongoose.model('Club', ClubSchema);
export default Club;
