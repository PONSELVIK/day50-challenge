import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50DescriptioncardComponent } from './day50-descriptioncard.component';

describe('Day50DescriptioncardComponent', () => {
  let component: Day50DescriptioncardComponent;
  let fixture: ComponentFixture<Day50DescriptioncardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50DescriptioncardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50DescriptioncardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
