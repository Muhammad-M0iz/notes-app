import { Schema, model, Document } from 'mongoose';


export interface INote extends Document {
  title: string | null;
  content: string; 
  color: string;   
  createdAt: Date;
  updatedAt: Date;
}

const noteSchema = new Schema<INote>(
  {
    title: {
      type: String,
      trim: true,
      default: null,
    },
    content: {
      type: String, 
      required: true,
    },
    color: {
      type: String,
      default: '#FFFFFF',
    },
  },
  {
    timestamps: true, 
  }
);

const Note = model<INote>('Note', noteSchema);
export default Note;