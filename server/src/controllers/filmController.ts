import type { Request, Response } from 'express';
import { Film } from '../models/Film.ts';

export const addFilm = async (req: Request, res: Response) => {
  try {
    // req.body contains the data sent from Postman/Angular
    const newFilm = new Film(req.body); 
    const savedFilm = await newFilm.save();
    res.status(201).json(savedFilm);
  } catch (error) {
    res.status(400).json({ message: "Error saving film", error });
  }
};

export const getAllFilms = async (req: Request, res: Response) => {
  try {
    const films = await Film.find();
    res.status(200).json(films);
  } catch (error) {
    res.status(500).json({ message: "Error fetching films", error });
  }
};