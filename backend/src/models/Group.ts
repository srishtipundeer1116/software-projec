import mongoose, { Document, Schema } from 'mongoose';

export interface IGroup extends Document {
  name: string;
  description: string;
  subject: string;
  memberCount: number;
  maxMembers: number;
  meetLink?: string;
  role: 'owner' | 'member' | null;
  createdAt: Date;
  updatedAt: Date;
}

const GroupSchema = new Schema<IGroup>(
  {
    name:        { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    subject:     { type: String, required: true, trim: true },
    memberCount: { type: Number, default: 1 },
    maxMembers:  { type: Number, required: true },
    meetLink:    { type: String, trim: true },
    role:        { type: String, enum: ['owner', 'member', null], default: null },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        return ret;
      },
    },
  }
);

export default mongoose.model<IGroup>('Group', GroupSchema);