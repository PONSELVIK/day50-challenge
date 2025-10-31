import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50InstructionsComponent } from './day50-instructions.component';

describe('Day50InstructionsComponent', () => {
  let component: Day50InstructionsComponent;
  let fixture: ComponentFixture<Day50InstructionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50InstructionsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50InstructionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
