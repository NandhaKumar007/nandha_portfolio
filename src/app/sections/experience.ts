import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-experience',
  imports: [RevealDirective],
  templateUrl: './experience.html',
})
export class Experience {
  private readonly line = viewChild.required<ElementRef<HTMLElement>>('line');

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const el = this.line().nativeElement;
      const update = () => {
        const box = el.getBoundingClientRect();
        el.style.setProperty('--p', String(Math.min(Math.max((innerHeight * 0.75 - box.top) / box.height, 0), 1)));
      };
      addEventListener('scroll', update, { passive: true });
      update();
      destroy.onDestroy(() => removeEventListener('scroll', update));
    });
  }
}
