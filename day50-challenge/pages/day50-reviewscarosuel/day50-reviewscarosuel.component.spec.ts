import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50ReviewscarosuelComponent } from './day50-reviewscarosuel.component';

describe('Day50ReviewscarosuelComponent', () => {
  let component: Day50ReviewscarosuelComponent;
  let fixture: ComponentFixture<Day50ReviewscarosuelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50ReviewscarosuelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50ReviewscarosuelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
