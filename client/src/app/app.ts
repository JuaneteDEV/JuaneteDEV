import { Component, inject, OnInit } from '@angular/core';
import { FilmService } from './services/film';
import { FilmForm } from './components/film-form/film-form';

@Component({
  selector: 'app-root',
  imports: [FilmForm],
  standalone: true,
 templateUrl: 'app.html',
  styleUrl: 'app.scss'
})
export class App implements OnInit {
  filmService = inject(FilmService);

  ngOnInit() {
    this.filmService.fetchFilms();
  }
}