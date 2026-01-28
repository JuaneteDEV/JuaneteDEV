// 1. Import express as a default package
import express from 'express';
import cors from 'cors';
// 2. Import types specifically using the 'import type' keyword
import type { Application, Request, Response } from 'express';
import { Film } from './models/Film.ts'; // Note the .js extension for ESM!
import { addFilm, getAllFilms } from './controllers/filmController.ts';
import mongoose from 'mongoose';
import 'dotenv/config'; // Automatically loads your .env file

const app: Application = express();

app.use(cors());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || '';

app.use(express.json());

// 1. Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    message: "Film Social API is live!",
    version: "2026.1.0",
    status: "Healthy"
  });
});

app.get('/api/films', getAllFilms);
app.post('/api/films', addFilm);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});