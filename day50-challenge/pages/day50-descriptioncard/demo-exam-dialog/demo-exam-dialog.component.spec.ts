import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoExamDialogComponent } from './demo-exam-dialog.component';

describe('DemoExamDialogComponent', () => {
  let component: DemoExamDialogComponent;
  let fixture: ComponentFixture<DemoExamDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DemoExamDialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemoExamDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
