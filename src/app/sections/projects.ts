import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { ScrollService } from '../core/scroll.service';
import { CASES, CaseStudy, PROJECTS } from '../data';

@Component({
  selector: 'app-projects',
  imports: [RevealDirective],
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly scroll = inject(ScrollService);
  protected readonly filters = [
    { id: 'all', label: 'All' }, { id: 'pay', label: 'Payments' },
    { id: 'live', label: 'Real-time' }, { id: 'tool', label: 'Tools and images' },
  ];
  protected readonly filter = signal('all');
  protected readonly visible = computed(() =>
    PROJECTS.filter(p => this.filter() === 'all' || p.filters.includes(this.filter())));
  protected readonly selected = signal<CaseStudy | null>(null);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  show(id: string) {
    this.selected.set(CASES[id]);
    this.scroll.lock(true);
    this.dialog().nativeElement.showModal();
    this.dialog().nativeElement.scrollTop = 0;
  }

  backdrop(e: MouseEvent) {
    const d = this.dialog().nativeElement;
    const r = d.getBoundingClientRect();
    const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (e.target === d && outside) d.close();
  }

  spotlight(e: PointerEvent) {
    const card = e.currentTarget as HTMLElement;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  }
}
