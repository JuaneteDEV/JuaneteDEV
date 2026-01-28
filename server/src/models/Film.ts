import { Schema, model, Document } from 'mongoose';

// 1. Define the TypeScript Interface
export interface IFilm extends Document {
  title: string;
  director: string;
  year: number;
  genre: string[];
  description: string;
  posterUrl?: string;
  likes: number;
  addedBy: string; // We'll eventually link this to a User ID
  createdAt: Date;
}

// 2. Define the Mongoose Schema
const filmSchema = new Schema<IFilm>({
  title: { type: String, required: true, trim: true },
  director: { type: String, required: true },
  year: { type: Number, required: true },
  genre: { type: [String], default: [] },
  description: { type: String, required: true },
  posterUrl: { type: String, default: 'https://via.placeholder.com/150' },
  likes: { type: Number, default: 0 },
  addedBy: { type: String, required: true },
}, {
  timestamps: true // Automatically adds createdAt and updatedAt
});

// 3. Export the Model
export const Film = model<IFilm>('Film', filmSchema);