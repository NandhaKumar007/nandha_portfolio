import { Component, DestroyRef, afterNextRender, inject } from '@angular/core';
import { ScrollService } from './core/scroll.service';
import { Header } from './sections/header';
import { Hero } from './sections/hero';
import { Stats } from './sections/stats';
import { About } from './sections/about';
import { Skills } from './sections/skills';
import { Projects } from './sections/projects';
import { Services } from './sections/services';
import { Experience } from './sections/experience';
import { Contact } from './sections/contact';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Stats, About, Skills, Projects, Services, Experience, Contact],
  template: `
    <app-header />
    <main id="top">
      <app-hero />
      <app-stats />
      <app-about />
      <app-skills />
      <app-projects />
      <app-services />
      <app-experience />
      <app-contact />
    </main>
  `,
})
export class App {
  constructor() {
    const scroll = inject(ScrollService);
    const destroy = inject(DestroyRef);
    afterNextRender(() => destroy.onDestroy(scroll.start()));
  }
}
