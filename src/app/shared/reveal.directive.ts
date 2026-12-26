import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Fades an element up the first time it scrolls into view. */
@Directive({ selector: '[appReveal]', host: { class: 'rv' } })
export class RevealDirective {
  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add('in');
        io.disconnect();
      }, { threshold: 0.08 });
      io.observe(el);
      destroy.onDestroy(() => io.disconnect());
    });
  }
}
