import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IFilm } from '../../../../server/src/models/Film'; // We can share the type!

@Injectable({
  providedIn: 'root'
})
export class FilmService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/films';

  // We use a Signal to hold the film list
  films = signal<IFilm[]>([]);

  fetchFilms() {
    this.http.get<IFilm[]>(this.apiUrl).subscribe(data => {
      this.films.set(data); // Updating the signal updates the UI automatically
    });
  }
}