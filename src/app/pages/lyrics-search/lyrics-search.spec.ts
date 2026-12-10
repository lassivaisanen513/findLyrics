import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LyricsSearch } from './lyrics-search';

describe('LyricsSearch', () => {
  let component: LyricsSearch;
  let fixture: ComponentFixture<LyricsSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LyricsSearch],
    }).compileComponents();

    fixture = TestBed.createComponent(LyricsSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
