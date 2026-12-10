import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LyricsService } from '../../services/lyrics';


@Component({
  selector: 'app-lyrics-search',
  standalone: true,
  providers: [LyricsService],
  imports: [CommonModule, FormsModule],
  templateUrl: './lyrics-search.html',
  styleUrl: './lyrics-search.css'
})
export class LyricsSearchComponent {

  lyricsService = inject(LyricsService);

  song: string = '';
  errorMessage: string = '';

  lyricsData$ = this.lyricsService.searchLyrics(this.song);

  search() {
    if (!this.song) {
      this.errorMessage = 'Ei hakutulosta';
      return;

    }


    this.errorMessage = '';
    this.lyricsData$ = this.lyricsService.searchLyrics(this.song);

  }
}

