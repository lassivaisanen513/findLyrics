import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LyricsSearchComponent } from './lyrics-search';

describe('LyricsSearch', () => {
  let component: LyricsSearchComponent;
  let fixture: ComponentFixture<LyricsSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LyricsSearchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LyricsSearchComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
