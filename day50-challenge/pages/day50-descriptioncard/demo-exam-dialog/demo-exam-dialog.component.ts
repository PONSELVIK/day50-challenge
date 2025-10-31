import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { EngagementService } from '../../../../plan-core/service/engagement.service';
@Component({
  selector: 'app-demo-exam-dialog',
  templateUrl: './demo-exam-dialog.component.html',
  styleUrls: ['./demo-exam-dialog.component.scss'],
})
export class DemoExamDialogComponent {
  phone: string = '';
  name: string = '';
  loading = false;
  error?: string;

  constructor(
    private eng: EngagementService,
    private http: HttpClient,
    private dialogRef: MatDialogRef<DemoExamDialogComponent>
  ) { }

  validatePhone(p: string) {
    const normalized = p.replace(/\s+/g, '');
    const re = /^\+?[0-9]{8,15}$/;
    return re.test(normalized) ? normalized : null;
  }
  allowOnlyNumbers(event: KeyboardEvent) {
    const charCode = event.charCode ? event.charCode : event.keyCode;
    // Allow only digits 0-9
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }

  async submit() {
    this.error = undefined;

    const digitsOnly = this.phone.replace(/\D/g, '');
    if (!/^\d{10}$/.test(digitsOnly)) {
      this.error = 'Please enter a valid 10-digit mobile number';
      return;
    }

    this.phone = digitsOnly; // store cleaned number
    this.loading = true;

    try {
      const snapshot = this.eng;
      await this.http.post('/api/send-otp', { phone: this.phone, snapshot }).toPromise();
      this.eng.setPhone(this.phone);
      this.dialogRef.close('verified');
    } catch (err: any) {
      this.error = err?.error?.message || 'Failed to send OTP, try again later';
    } finally {
      this.loading = false;
    }
  }


  cancel() {
    this.dialogRef.close('cancelled'); // <-- close dialog
  }
}
