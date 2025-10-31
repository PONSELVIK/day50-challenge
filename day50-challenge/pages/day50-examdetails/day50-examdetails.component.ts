import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-day50-examdetails',
  templateUrl: './day50-examdetails.component.html',
  styleUrls: ['./day50-examdetails.component.scss']
})
export class Day50ExamdetailsComponent implements AfterViewInit {
  @ViewChildren('cardLeft, cardRight') cards!: QueryList<ElementRef>;
  visible: boolean[] = [false, false];

  card1Features: string[] = [];
  card2Features: string[] = [];

  card1Title = '';
  card2Title = '';
  sectionTitle = '';
  sectionSubtitle = '';

  constructor(private translate: TranslateService) { }

  ngOnInit(): void {
    this.loadTranslations();

    // Update when language changes
    this.translate.onLangChange.subscribe(() => {
      this.loadTranslations();
    });
  }

  loadTranslations() {
    this.translate.get('SERVICES.TITLE').subscribe(res => this.sectionTitle = res);
    this.translate.get('SERVICES.SUBTITLE').subscribe(res => this.sectionSubtitle = res);
    this.translate.get('SERVICES.CARD1.TITLE').subscribe(res => this.card1Title = res);
    this.translate.get('SERVICES.CARD2.TITLE').subscribe(res => this.card2Title = res);
    this.translate.get('SERVICES.CARD1.FEATURES').subscribe((res: string[]) => this.card1Features = res);
    this.translate.get('SERVICES.CARD2.FEATURES').subscribe((res: string[]) => this.card2Features = res);
  }
  ngAfterViewInit() {
    this.cards.forEach((card, index) => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          this.visible[index] = true;
        }
      }, { threshold: 0.2 });
      observer.observe(card.nativeElement);
    });
  }
}
