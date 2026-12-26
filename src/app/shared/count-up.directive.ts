import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { reducedMotion } from '../core/scroll.service';

/** Counts from zero to the value when visible. */
@Directive({ selector: '[appCountUp]' })
export class CountUpDirective {
  readonly appCountUp = input.required<number>();
  readonly suffix = input('');

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const end = this.appCountUp();
      const motionReduced = reducedMotion();
      el.textContent = (motionReduced ? end : 0) + this.suffix();
      if (motionReduced) return;
      let frame = 0;
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        let start: number | undefined;
        const step = (t: number) => {
          start ??= t;
          const p = Math.min((t - start) / 1400, 1);
          el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + this.suffix();
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      }, { threshold: 0.6 });
      io.observe(el);
      destroy.onDestroy(() => { io.disconnect(); cancelAnimationFrame(frame); });
    });
  }
}
