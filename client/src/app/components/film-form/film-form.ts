import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilmService } from '../../services/film';
@Component({
  selector: 'app-film-form',
  imports: [FormsModule],
  templateUrl: './film-form.html',
  styleUrl: './film-form.scss',
})
export class FilmForm {

private filmService = inject(FilmService);

//FORM STATE USING SIGNALS
title = signal('');
director = signal('');
year = signal(2026);
description = signal('');
loading = signal(false);

async handleSubmit(){
  this.loading.set(true);
  
  

}

}
