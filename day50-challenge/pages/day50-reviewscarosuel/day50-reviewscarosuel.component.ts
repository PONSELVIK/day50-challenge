import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-day50-reviewscarosuel',
  templateUrl: './day50-reviewscarosuel.component.html',
  styleUrls: ['./day50-reviewscarosuel.component.scss']
})
export class Day50ReviewscarosuelComponent implements AfterViewInit {
  @ViewChildren('testimonialHeading') sections!: QueryList<ElementRef>;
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

    setTimeout(() => this.visible[1] = true, 600);
  }

  testimonials = [
    {
      initial: 'V',
      name: 'Venba Selvaraj',
      role: 'Student',
      text: `I recently started using the "vidhvaa" app, & it has transformed my study routine! 
             I joined the 50 days challenge, which has really helped me develop discipline. 
             The app encourages early mornings and a consistent study schedule, making me more productive. 
             The user-friendly features and engaging tests make learning enjoyable. 
             I've noticed improvements in my focus and retention since I started. 
             If you're looking to boost your study habits and stay disciplined, 
             I highly recommend giving "vidhvaa" a try.`
    },
    {
      initial: 'G',
      name: 'Gayu Srini',
      role: 'Student',
      text: `This app has been a game-changer for my preparation! 
             The quizzes and study materials are so well-curated that they make learning both engaging and effective. 
             I particularly love the contests during special occasions, 
             which not only test my knowledge but also reward my efforts – 
             This app is perfect for anyone aiming to excel in competitive exams. 
             Kudos to the team for creating such a fantastic platform!`
    },
    {
      initial: 'U',
      name: 'Uvasri S.A',
      role: 'Student',
      text: `The Vidhvaa App is very useful for government exam preparation, providing helpful study materials, mock tests and competitions. It not only helps me practice but also highlights my minor mistakes, allowing me to improve. This was my first time participating and I won ₹1000 as a cash prize. Thanks to the Vidhvaa team! Looking forward to the next competition!✨️`
    }, {
      initial: 'A',
      name: 'Gayu Srini',
      role: 'Student',
      text: `This app has been a game-changer for my preparation! 
             The quizzes and study materials are so well-curated that they make learning both engaging and effective. 
             I particularly love the contests during special occasions, 
             which not only test my knowledge but also reward my efforts – 
             This app is perfect for anyone aiming to excel in competitive exams. 
             Kudos to the team for creating such a fantastic platform!`
    }, {
      initial: 'R',
      name: 'Rithigaa Somasundaram',
      role: 'Student',
      text: `Vidhvaa app is very useful for both aspirants who are preparing for competitive exams and students who are studying in school. Live online exam is very useful for me in my preparation especially taking exams in this app will help us in time management and the question are all in very good. I hope this app is one of the best for TNPSC and govt exam aspirants.`
    }, {
      initial: 'S',
      name: 'Sheeba Rani',
      role: 'Student',
      text: `Vidhvaa app is very useful for me to check preparatory level of my competitive exams, Especially to analyse, how long I have taken time to answer each questions, within stipulated time, I have to answer the questions, so it automatically increase my concentration level while iam attending the test, In same way questions in vidhvaa app, as per government syllabus, so it's very helpful to attend test series continuously.`
    }
  ];
}
