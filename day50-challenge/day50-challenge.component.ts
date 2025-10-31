import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { EngagementService } from '../plan-core/service/engagement.service';
import { fromEvent, Subject, takeUntil } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-day50-challenge',
  templateUrl: './day50-challenge.component.html',
  styleUrls: ['./day50-challenge.component.scss']
})
export class Day50ChallengeComponent {

  currentLang: 'en' | 'ta' = 'en';

  constructor(private translate: TranslateService) {
    // Initialize translation for this module only
    this.translate.addLangs(['en', 'ta']);
    this.translate.setDefaultLang('en');
    this.translate.use('en');
    console.log(this.currentLang);
    
  }

  toggleLanguage() {
    this.currentLang = this.currentLang === 'en' ? 'ta' : 'en';
    this.translate.use(this.currentLang);
  }










  // private destroy$ = new Subject<void>();

  // constructor(public engagementService: EngagementService) {}

  // ngOnInit() {
  //   this.engagementService.trackPageView(false);

  //   // Listen for high intent users using RxJS
  //   fromEvent<CustomEvent>(window, 'vidhvaa-high-intent')
  //     .pipe(takeUntil(this.destroy$))
  //     .subscribe(event => {
  //       console.log('🔥 High intent user detected!', event.detail);
  //       this.onHighIntentDetected(event.detail);
  //     });
  // }

  // @HostListener('click', ['$event'])
  // onPageClick(event: MouseEvent) {
  //   const target = event.target as HTMLElement;
  //   const isHighValue = this.isHighValueElement(target);
  //   this.engagementService.trackClick(isHighValue ? 'high' : 'low');
  // }

  // private isHighValueElement(element: HTMLElement): boolean {
  //   let current: HTMLElement | null = element;

  //   while (current) {
  //     if (current.dataset?.['engagement'] === 'high') return true;

  //     const classList = current.classList;
  //     if (
  //       classList.contains('cta-button') ||
  //       classList.contains('register-btn') ||
  //       classList.contains('pricing-card') ||
  //       classList.contains('payment-button') ||
  //       current.tagName === 'BUTTON'
  //     ) {
  //       return true;
  //     }

  //     current = current.parentElement;
  //   }

  //   return false;
  // }

  // private onHighIntentDetected(userData: any) {
  //   console.log('User data:', userData);
  //   // Show discount popup
  //   // Trigger special offer
  //   // Scroll to registration
  // }

  // ngOnDestroy() {
  //   // Automatic cleanup with takeUntil
  //   this.destroy$.next();
  //   this.destroy$.complete();
  // }
}
