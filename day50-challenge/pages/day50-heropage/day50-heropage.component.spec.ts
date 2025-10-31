import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50HeropageComponent } from './day50-heropage.component';

describe('Day50HeropageComponent', () => {
  let component: Day50HeropageComponent;
  let fixture: ComponentFixture<Day50HeropageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50HeropageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50HeropageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
