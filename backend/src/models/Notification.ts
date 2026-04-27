import mongoose, { Document, Schema } from 'mongoose';
 
export interface INotification extends Document {
  message: string;
  type: 'join' | 'invite' | 'update';
  read: boolean;
  createdAt: Date;
  updatedAt: Date;
}
 
const NotificationSchema = new Schema<INotification>(
  {
    message: { type: String, required: true, trim: true },
    type:    { type: String, enum: ['join', 'invite', 'update'], required: true },
    read:    { type: Boolean, default: false },
  },
  { timestamps: true }
);
 
export default mongoose.model<INotification>('Notification', NotificationSchema);
 