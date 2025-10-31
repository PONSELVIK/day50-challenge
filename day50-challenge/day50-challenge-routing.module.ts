import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Day50ChallengeComponent } from './day50-challenge.component';

const routes: Routes = [{ path: '', component: Day50ChallengeComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Day50ChallengeRoutingModule { }
