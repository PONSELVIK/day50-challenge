import { Component, AfterViewInit, ElementRef, QueryList, ViewChildren, OnInit, OnDestroy } from '@angular/core';
import { TranslateService, LangChangeEvent } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-day50-pricecard',
  templateUrl: './day50-pricecard.component.html',
  styleUrls: ['./day50-pricecard.component.scss']
})
export class Day50PricecardComponent implements AfterViewInit, OnInit, OnDestroy {
  @ViewChildren('card') cards!: QueryList<ElementRef>;
  visible: boolean[] = [];
  prizes = [
    { img: 'assets/img/day-50/day50-price1.webp', amount: '₹50,000', tagline: 'Top Performer Award' },
    { img: 'assets/img/day-50/day50-price2.webp', amount: '₹25,000', tagline: 'Excellence in Learning' },
    { img: 'assets/img/day-50/day50-price3.webp', amount: '₹10,000', tagline: 'Consistency Champion' },
    { img: 'assets/img/day-50/day50-price4.webp', amount: '₹5,000', tagline: 'Best Improvement' }
  ];

  private langSub!: Subscription;

  constructor(private translate: TranslateService) {}

  ngOnInit() {
    this.loadPrizes();

    // Listen for language changes
    this.langSub = this.translate.onLangChange.subscribe((event: LangChangeEvent) => {
      this.loadPrizes(); // reload prizes when language changes
    });
  }

  ngOnDestroy() {
    this.langSub.unsubscribe();
  }

  loadPrizes() {
    this.translate.get('PRIZES.ITEMS').subscribe((items: any[]) => {
      this.prizes = items.map((item, i) => ({
        amount: item.AMOUNT,
        tagline: item.TAGLINE,
        img: this.prizes[i]?.img
      }));
      this.visible = this.prizes.map(() => false); // reset animation
      setTimeout(() => this.initObservers(), 0);
    });
  }

  initObservers() {
    this.cards.forEach((card, index) => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) this.visible[index] = true;
      }, { threshold: 0.2 });
      observer.observe(card.nativeElement);
    });
  }

  ngAfterViewInit() {
    if (this.cards.length) this.initObservers();
  }
}
