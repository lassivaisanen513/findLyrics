import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

export class LyricsService {
    private httpClient = inject(HttpClient);

    private url: string = 'https://lrclib.net/api/search?q=';

    searchLyrics(song: string): Observable<any> {
        return this.httpClient.get<any>(this.url + song);
    }
}