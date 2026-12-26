import { Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';
import { reducedMotion } from '../core/scroll.service';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly words = 'I build web apps from screen to database.'.split(' ');
  protected readonly layers = [
    { title: 'Screen', tech: 'Angular, TypeScript, RxJS, Material' },
    { title: 'API', tech: 'Node.js, Express, REST, JWT, Socket.io' },
    { title: 'Database', tech: 'MySQL, MongoDB, indexing' },
  ];
  protected readonly flow: [number, string][] = [
    [0, 'Customer taps “Pay”'], [1, 'API checks the login and the order'], [2, 'Database saves the payment'],
    [1, 'API sends the confirmation'], [0, 'Screen shows “Payment received”'],
  ];
  protected readonly step = signal(-1);

  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    if (reducedMotion()) return;
    const parallax = () => {
      const stack = host.querySelector<HTMLElement>('.stack')?.parentElement;
      if (stack) stack.style.transform = innerWidth > 860 ? `translate3d(0,${Math.min(scrollY, innerHeight) * 0.12}px,0)` : '';
    };
    addEventListener('scroll', parallax, { passive: true });
    destroy.onDestroy(() => removeEventListener('scroll', parallax));
    const timer = setInterval(() => this.step.update(s => (s + 1) % this.flow.length), 1500);
    destroy.onDestroy(() => clearInterval(timer));
  }
}
