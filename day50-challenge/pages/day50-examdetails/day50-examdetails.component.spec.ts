import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50ExamdetailsComponent } from './day50-examdetails.component';

describe('Day50ExamdetailsComponent', () => {
  let component: Day50ExamdetailsComponent;
  let fixture: ComponentFixture<Day50ExamdetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50ExamdetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50ExamdetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
