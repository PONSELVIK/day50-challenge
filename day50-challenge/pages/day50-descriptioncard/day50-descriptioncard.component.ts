import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DemoExamDialogComponent } from './demo-exam-dialog/demo-exam-dialog.component';
import { Router } from '@angular/router';
import { DemoExamPopupComponent } from '../../../plan-core/component/demo-exam/demo-exam-popup/demo-exam-popup.component';
import { EngagementService } from '../../../plan-core/service/engagement.service';
import { Subscription } from 'rxjs';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-day50-descriptioncard',
  templateUrl: './day50-descriptioncard.component.html',
  styleUrls: ['./day50-descriptioncard.component.scss']
})
export class Day50DescriptioncardComponent implements AfterViewInit {
  @ViewChildren('aboutText, aboutImage') sections!: QueryList<ElementRef>;
  visible: boolean[] = [false, false];
  showPopup = false;
  features: string[] = [];
  stats: { NUMBER: string, LABEL: string }[] = [];
  private langSub!: Subscription;
  constructor(
    private eng: EngagementService,
    private router: Router,
    private dialog: MatDialog,
    private translate: TranslateService
  ) { }

  ngOnInit() {
    this.loadTranslations();
    this.langSub = this.translate.onLangChange.subscribe(() => {
      this.loadTranslations();
    });
  }

  ngOnDestroy() {
    this.langSub.unsubscribe();
  }

  loadTranslations() {
    this.translate.get('DESCRIPTION.FEATURES').subscribe((res: string[]) => this.features = res);
    this.translate.get('DESCRIPTION.STATS').subscribe((res: any[]) => this.stats = res);
  }

  ngAfterViewInit() {
    this.sections.forEach((section, index) => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) this.visible[index] = true;
      }, { threshold: 0.2 });
      observer.observe(section.nativeElement);
    });
  }

  onDemoClick() {
    const score = this.eng.getScore();
    const stored = JSON.parse(localStorage.getItem('engagementState') || '{}');
    const phone = stored.phone;
    const minScore = 6;

    if (phone && score >= minScore) {
      this.router.navigate(['/demo-exam']);
    } else {
      const dialogRef = this.dialog.open(DemoExamPopupComponent, {
        maxWidth: '90vw',
        maxHeight: '90vh',
        width: '800px',
        height: 'auto',
        panelClass: 'custom-dialog-container'
      });
      dialogRef.afterClosed().subscribe(result => {
        if (result === 'verified') {
          this.router.navigate(['/demo-exam']);
        }
      });
    }
  }


}
