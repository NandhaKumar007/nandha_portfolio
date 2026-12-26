import { Injectable, signal } from '@angular/core';
import Lenis from 'lenis';

export const reducedMotion = () => document.documentElement.dataset['motion'] === 'off';

/** One place for smooth scrolling and scroll state. */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  readonly progress = signal(0);
  readonly active = signal('');
  /** Current scroll speed, used by the skill rows. */
  velocity = 0;
  private lenis?: Lenis;

  start(): () => void {
    if (!reducedMotion()) {
      this.lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
      this.lenis.on('scroll', (l: Lenis) => (this.velocity = l.velocity));
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      this.progress.set(max > 0 ? scrollY / max : 0);
      let current = '';
      for (const id of ['about', 'skills', 'work', 'services', 'experience', 'hire']) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 200) current = id;
      }
      this.active.set(current);
    };
    // In-page links: scroll smoothly without reloading (base href is relative).
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a[href^="#"]');
      if (!link) return;
      e.preventDefault();
      this.to(link.getAttribute('href')!.slice(1));
    };
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    onScroll();
    return () => {
      removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      this.lenis?.destroy();
    };
  }

  to(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = id === 'top' ? 0 : el.getBoundingClientRect().top + scrollY - 70;
    if (this.lenis) this.lenis.scrollTo(top, { duration: 1.2 });
    else scrollTo(0, top);
  }

  lock(locked: boolean) {
    if (locked) this.lenis?.stop();
    else this.lenis?.start();
    document.body.style.overflow = locked ? 'hidden' : '';
  }
}
