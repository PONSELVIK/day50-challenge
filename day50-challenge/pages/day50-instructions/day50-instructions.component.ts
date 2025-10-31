import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren, ViewEncapsulation } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-day50-instructions',
  templateUrl: './day50-instructions.component.html',
  styleUrls: ['./day50-instructions.component.scss'],
  // encapsulation: ViewEncapsulation.None
})
export class Day50InstructionsComponent implements AfterViewInit {
  @ViewChildren('instImage, instContent') sections!: QueryList<ElementRef>;
  visible: boolean[] = [false, false, false];
  guidelines: string[] = [];
  general: string[] = [];
  contactTitle = '';
  contactNumbers = '';

  constructor(private translate: TranslateService) { }

  ngOnInit(): void {
    this.loadTranslations();
    this.translate.onLangChange.subscribe(() => this.loadTranslations());
  }

  loadTranslations() {
    this.translate.get('INSTRUCTIONS').subscribe((res: any) => {
      this.guidelines = res.GUIDELINES_POINTS;
      this.general = res.GENERAL_POINTS;
      this.contactTitle = res.CONTACT_TITLE;
      this.contactNumbers = res.CONTACT_NUMBERS;
    });
  }

  ngAfterViewInit() {
    this.sections.forEach((section, index) => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          this.visible[index] = true;
        }
      }, { threshold: 0.2 });
      observer.observe(section.nativeElement);
    });

    // Trigger list animation after content is visible
    setTimeout(() => this.visible[2] = true, 800);
  }

  activeTab1 = 'instuc1';
  activeTab = 'stage1';

  stage1(activeTab: any) {
    this.activeTab = activeTab;
  }
  stage2(activeTab: any) {
    this.activeTab = activeTab;
  }


  instuc1(activeTab1: any) {
    this.activeTab1 = activeTab1;
  }
  instuc2(activeTab1: any) {
    this.activeTab1 = activeTab1;
  }
  toggleStage(stage: string) {
    this.activeTab = stage;
  }
}
