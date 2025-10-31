import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50PricecardComponent } from './day50-pricecard.component';

describe('Day50PricecardComponent', () => {
  let component: Day50PricecardComponent;
  let fixture: ComponentFixture<Day50PricecardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50PricecardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50PricecardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
