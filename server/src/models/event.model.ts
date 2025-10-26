import { Schema, model, Document } from 'mongoose';
import { INote } from './note.model.js';

export interface IEvent extends Document {
  name: string;
  notes: INote['_id'][]; 
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    notes: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Note', 
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Event = model<IEvent>('Event', eventSchema);
export default Event;