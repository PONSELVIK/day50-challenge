import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50DownloadcardComponent } from './day50-downloadcard.component';

describe('Day50DownloadcardComponent', () => {
  let component: Day50DownloadcardComponent;
  let fixture: ComponentFixture<Day50DownloadcardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50DownloadcardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50DownloadcardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
