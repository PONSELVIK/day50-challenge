import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-day50-events',
  templateUrl: './day50-events.component.html',
  styleUrls: ['./day50-events.component.scss']
})
export class Day50EventsComponent implements AfterViewInit {
  @ViewChildren('eventsTitle, eventsVideo, eventsCarousel') sections!: QueryList<ElementRef>;
  visible: boolean[] = [false, false, false];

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

  customCareerOptions: OwlOptions = {
    margin: 0,
    loop: true,
    autoplay: true,
    autoplayTimeout: 4500,
    autoplayHoverPause: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    // navText: [''],
    navText: ["<i class='fa fa-chevron-left'></i>", "<i class='fa fa-chevron-right'></i>"],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      600: {
        items: 2
      },
      740: {
        items: 2
      },
      940: {
        items: 3
      },
      1199: {
        items: 3
      }
    },
    nav: true

  }
}
