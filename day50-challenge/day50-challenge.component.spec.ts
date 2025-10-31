import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50ChallengeComponent } from './day50-challenge.component';

describe('Day50ChallengeComponent', () => {
  let component: Day50ChallengeComponent;
  let fixture: ComponentFixture<Day50ChallengeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50ChallengeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50ChallengeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
