import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EngagementMeterComponent } from './engagement-meter.component';

describe('EngagementMeterComponent', () => {
  let component: EngagementMeterComponent;
  let fixture: ComponentFixture<EngagementMeterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EngagementMeterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EngagementMeterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
