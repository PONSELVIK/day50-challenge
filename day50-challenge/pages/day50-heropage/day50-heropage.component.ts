import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnInit,
  QueryList,
  ViewChildren
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiserviceService } from 'src/app/apiservice.service';
import { MatDialog } from '@angular/material/dialog';
import { EngagementService } from '../../../plan-core/service/engagement.service';
import { Router } from '@angular/router';
import { ContactFormComponent } from '../../..//plan-core/component/contact-form/contact-form.component';
import { ContactFormResponseComponent } from '../../..//plan-core/component/contact-form-response/contact-form-response.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-day50-heropage',
  templateUrl: './day50-heropage.component.html',
  styleUrls: ['./day50-heropage.component.scss']
})
export class Day50HeropageComponent implements OnInit, AfterViewInit {
  @ViewChildren('heroText, heroImage') sections!: QueryList<ElementRef>;
  visible: boolean[] = [false, false];

  loginForm!: FormGroup;
  score = 0;
  private subs = new Subscription();
  private dialogOpen = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiserviceService,
    private dialog: MatDialog,
    private engagementService: EngagementService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initializeForm();

    this.engagementService.state$.subscribe(state => {
      this.score = state.score;
    });
  }

  ngAfterViewInit(): void {
    this.sections.forEach((section, index) => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          this.visible[index] = true;
        }
      }, { threshold: 0.2 });
      observer.observe(section.nativeElement);
    });
  }
  @HostListener('click')
  onClickAnywhere() {
    if (!this.dialogOpen) {
    }
  }
  @HostListener('window:scroll', [])
  onScroll() {
    if (!this.dialogOpen) {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.min(100, Math.round((scrollTop / docHeight) * 100));
    }
  }

  initializeForm(): void {
    this.loginForm = this.fb.group({
      userName: ['', [Validators.required, Validators.pattern('^[a-zA-Z. ]+$')]],
      userEmail: ['', [Validators.required, Validators.email]],
      userMobile: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]]
    });
  }

  openDialog(): void {
    this.dialogOpen = true;
    const dialogRef = this.dialog.open(ContactFormComponent, {
      panelClass: 'custom-modalbox',
      data: { status: '', message: '50daychallenge' }
    });
    dialogRef.afterClosed().subscribe(() => {
      this.dialogOpen = false; 
    });
  }

  onSubmit(): void {
    this.loginForm.markAllAsTouched();
    if (!this.loginForm.valid) return;

    const formData = this.loginForm.value;

    this.apiService.Current_Affairs_Quiz_Enquiry(formData).subscribe((res: any) => {
      const dialogData = res.Message === ' Entry is added successfully..'
        ? { heading: 'Success', message: 'Request Submitted Successfully' }
        : { heading: 'Invalid', message: 'Email or Mobile number is already registered' };

      const dialogRef = this.dialog.open(ContactFormResponseComponent, {
        panelClass: 'custom-modalbox',
        data: { status: '', ...dialogData }
      });
      dialogRef.afterClosed().subscribe(() => {
        this.dialogOpen = false;
      });

      if (res.Message === ' Entry is added successfully..') {
        this.loginForm.reset();
      }
    });
  }

  fetchData(): void {
     this.dialogOpen = true; 
    const PlanCode = 'PLA202509D128';
    const PlanName = '50 Days Challenge';
    const PlanAmount = '250';

    const postData = { planCode: PlanCode };

    this.apiService.showcoupencode(postData).subscribe((res: any) => {
      this.router.navigate(['/Payment'], {
        state: {
          data: {
            plancode: PlanCode,
            planname: PlanName,
            planamount: PlanAmount,
            status: res.status
          }
        }
      });
    });
  }
}
