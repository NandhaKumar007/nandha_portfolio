import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { CountUpDirective } from '../shared/count-up.directive';
import { STATS } from '../data';

@Component({
  selector: 'app-stats',
  imports: [RevealDirective, CountUpDirective],
  templateUrl: './stats.html',
})
export class Stats {
  protected readonly stats = STATS;
}
