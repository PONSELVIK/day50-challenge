import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { BsDropdownConfig, BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { Day50ChallengeRoutingModule } from './day50-challenge-routing.module';
import { Day50ChallengeComponent } from './day50-challenge.component';
import { Day50HeropageComponent } from './pages/day50-heropage/day50-heropage.component';
import { Day50DownloadcardComponent } from './pages/day50-downloadcard/day50-downloadcard.component';
import { Day50EventsComponent } from './pages/day50-events/day50-events.component';
import { Day50InstructionsComponent } from './pages/day50-instructions/day50-instructions.component';
import { Day50ReviewscarosuelComponent } from './pages/day50-reviewscarosuel/day50-reviewscarosuel.component';
import { Day50DescriptioncardComponent } from './pages/day50-descriptioncard/day50-descriptioncard.component';
import { Day50FaqComponent } from './pages/day50-faq/day50-faq.component';
import { Day50ExamdetailsComponent } from './pages/day50-examdetails/day50-examdetails.component';
import { Day50PricecardComponent } from './pages/day50-pricecard/day50-pricecard.component';
import { DemoExamDialogComponent } from './pages/day50-descriptioncard/demo-exam-dialog/demo-exam-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MaterialModule } from 'src/app/material/material.module';
import { EngagementMeterComponent } from './pages/engagement-meter/engagement-meter.component';
import { PlanCoreModule } from '../plan-core/plan-core.module';
import { TranslateModule, TranslateLoader, TranslateStore } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

export function Day50HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    Day50ChallengeComponent,
    Day50HeropageComponent,
    Day50DownloadcardComponent,
    Day50EventsComponent,
    Day50InstructionsComponent,
    Day50ReviewscarosuelComponent,
    Day50DescriptioncardComponent,
    Day50FaqComponent,
    Day50ExamdetailsComponent,
    Day50PricecardComponent,
    DemoExamDialogComponent,
    EngagementMeterComponent,
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MaterialModule,
    Day50ChallengeRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    BsDropdownModule.forRoot(),
    CarouselModule,
    PlanCoreModule,
    TranslateModule.forChild({
      loader: {
        provide: TranslateLoader,
        useFactory: Day50HttpLoaderFactory,
        deps: [HttpClient]
      },
      isolate: true  
    })
  ],
  exports: [
    MatDialogModule,
  ],
  providers: [BsDropdownConfig,TranslateStore],
})
export class Day50ChallengeModule { }
