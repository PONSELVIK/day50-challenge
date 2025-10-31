import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { FaqService } from '../../../plan-core/service/faq.service';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-day50-faq',
  templateUrl: './day50-faq.component.html',
  styleUrls: ['./day50-faq.component.scss']
})
export class Day50FaqComponent implements AfterViewInit {
  @ViewChildren('faqHeading') sections!: QueryList<ElementRef>;
  visible: boolean[] = [true,true,true, true,true];
  

   faqItems = [
    { question: 'FAQ.Q1', answer: 'FAQ.A1' },
    { question: 'FAQ.Q2', answer: 'FAQ.A2' },
    { question: 'FAQ.Q3', answer: 'FAQ.A3' },
    { question: 'FAQ.Q4', answer: 'FAQ.A4' },
    { question: 'FAQ.Q5', answer: 'FAQ.A5' }
  ];

  ngAfterViewInit() {
    this.sections.forEach((section, index) => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          this.visible[index] = true;
        }
      }, { threshold: 0.2 });
      observer.observe(section.nativeElement);
    });

    setTimeout(() => this.visible[1] = true, 600);
  }

  // faqs: { question: string, answer: string }[] = [];

  constructor(private faqService: FaqService,private translate:TranslateService) { }

  ngOnInit(): void {
    // this.faqService.getFaqs().subscribe(data => {
    //   this.faqs = data;
    // });
  }
}
