import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-day50-downloadcard',
  templateUrl: './day50-downloadcard.component.html',
  styleUrls: ['./day50-downloadcard.component.scss']
})
export class Day50DownloadcardComponent implements AfterViewInit {
  @ViewChildren('downloadText, downloadButtons') sections!: QueryList<ElementRef>;
  visible: boolean[] = [false, false];

  ngAfterViewInit() {
    this.sections.forEach((section, index) => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          this.visible[index] = true;
        }
      }, { threshold: 0.2 });
      observer.observe(section.nativeElement);
    });
  }
}