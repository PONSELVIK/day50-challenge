import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { EngagementService, EngagementState } from '../../../plan-core/service/engagement.service';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-engagement-meter',
  templateUrl: './engagement-meter.component.html',
  styleUrls: ['./engagement-meter.component.scss']
})
export class EngagementMeterComponent implements OnInit, OnDestroy {
  state$: Observable<EngagementState>;
  visible = true;
  showMeter = true;
  private dialogSub?: Subscription;

  constructor(private engagement: EngagementService,
    private dialog: MatDialog
  ) {
    this.state$ = this.engagement.state$;
    console.log('this.state$: ', this.state$);
  }
  ngOnInit(): void {
    this.dialogSub = this.dialog.afterAllClosed.subscribe(() => {
      this.visible = true;
    });

    this.dialog.openDialogs.length > 0 ? this.visible = false : this.visible = true;

    this.dialogSub.add(
      this.dialog.afterOpened.subscribe(() => {
        this.visible = false;
      })
    );
  }
  getIntentColor(level: string): string {
    switch (level) {
      case 'HIGH': return '#22c55e'; // Green
      case 'MEDIUM': return '#f59e0b'; // Orange
      case 'LOW': return '#ef4444'; // Red
      default: return '#6b7280'; // Gray
    }
  }

  getIntentEmoji(level: string): string {
    switch (level) {
      case 'HIGH': return '🔥';
      case 'MEDIUM': return '👍';
      case 'LOW': return '👀';
      default: return '📊';
    }
  }
  ngOnDestroy(): void {
    this.dialogSub?.unsubscribe();
  }
}
