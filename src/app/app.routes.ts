import { Routes } from '@angular/router';
import { LyricsSearchComponent } from './pages/lyrics-search/lyrics-search';

export const routes: Routes = [
    { path: '', component: LyricsSearchComponent },
    { path: 'getLyrics', component: LyricsSearchComponent },
];
