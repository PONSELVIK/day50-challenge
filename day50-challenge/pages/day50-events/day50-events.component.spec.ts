import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50EventsComponent } from './day50-events.component';

describe('Day50EventsComponent', () => {
  let component: Day50EventsComponent;
  let fixture: ComponentFixture<Day50EventsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50EventsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50EventsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
