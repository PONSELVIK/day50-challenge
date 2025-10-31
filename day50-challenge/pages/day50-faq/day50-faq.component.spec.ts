import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day50FaqComponent } from './day50-faq.component';

describe('Day50FaqComponent', () => {
  let component: Day50FaqComponent;
  let fixture: ComponentFixture<Day50FaqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Day50FaqComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day50FaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
