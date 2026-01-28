import { Component, inject, OnInit } from '@angular/core';
import { FilmService } from './services/film';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h1>🎬 My Film Social App</h1>
    <div class="film-grid">
      @for (film of filmService.films(); track film._id) {
        <div class="card">
          <h3>{{ film.title }}</h3>
          <p>{{ film.director }} ({{ film.year }})</p>
          <p>{{ film.description }}</p>
        </div>
      } @empty {
        <p>No films found. Go to Postman and add some!</p>
      }
    </div>
  `,
  styles: [`
    .film-grid { display: flex; gap: 20px; padding: 20px; }
    .card { border: 1px solid #ccc; padding: 15px; border-radius: 8px; width: 250px; }
  `]
})
export class App implements OnInit {
  filmService = inject(FilmService);

  ngOnInit() {
    this.filmService.fetchFilms();
  }
}