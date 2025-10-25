import mongoose, { Schema } from 'mongoose';

export interface IAttendance {
  user: mongoose.Types.ObjectId;
  date: Date;
  present: boolean;
  note?: string;
}

const AttendanceSchema = new Schema<IAttendance>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  present: { type: Boolean, default: false },
  note: String,
}, { timestamps: true });

const Attendance = (mongoose.models.Attendance as mongoose.Model<IAttendance>) || mongoose.model('Attendance', AttendanceSchema);
export default Attendance;
