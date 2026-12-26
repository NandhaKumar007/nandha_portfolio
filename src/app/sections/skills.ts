import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { ScrollService, reducedMotion } from '../core/scroll.service';
import { SKILL_GROUPS, SKILL_ROWS } from '../data';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.html',
})
export class Skills {
  protected readonly rows = SKILL_ROWS;
  protected readonly groups = SKILL_GROUPS;
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('stage');
  protected paused = -1;

  protected pause(row: number, e: PointerEvent) {
    if (e.pointerType === 'mouse') this.paused = row;
  }

  constructor() {
    const scroll = inject(ScrollService);
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (reducedMotion()) return;
      const el = this.host().nativeElement;
      const tracks = Array.from(el.querySelectorAll<HTMLElement>('.track'));
      const offsets = tracks.map(() => 0);
      let frame = 0;
      let last = 0;
      let boost = 0;
      // Rows drift in alternate directions and speed up while the page scrolls.
      const tick = (t: number) => {
        const dt = Math.min(t - last, 50) / 1000;
        last = t;
        boost += (Math.min(Math.abs(scroll.velocity), 40) - boost) * 0.08;
        tracks.forEach((track, i) => {
          if (i === this.paused) return;
          const half = (track.scrollWidth + 14) / 2; // 14px = gap between pills
          offsets[i] = (offsets[i] + dt * (40 + Math.min(boost * 14, 500))) % half;
          const x = this.rows[i].direction > 0 ? -offsets[i] : offsets[i] - half;
          track.style.transform = `translate3d(${x}px,0,0)`;
        });
        frame = requestAnimationFrame(tick);
      };
      // Animate only while the rows are on screen.
      const io = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      });
      io.observe(el);
      destroy.onDestroy(() => { io.disconnect(); cancelAnimationFrame(frame); });
    });
  }
}
