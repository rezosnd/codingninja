import mongoose, { Schema } from 'mongoose';

export interface IUser {
  name: string;
  email: string;
  role: 'student' | 'faculty' | 'club-admin';
  createdAt?: Date;
  updatedAt?: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['student', 'faculty', 'club-admin'], default: 'student' },
}, { timestamps: true });

const User = (mongoose.models.User as mongoose.Model<IUser>) || mongoose.model('User', UserSchema);
export default User;
