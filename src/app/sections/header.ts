import { Component, inject, signal } from '@angular/core';
import { ScrollService } from '../core/scroll.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
})
export class Header {
  protected readonly scroll = inject(ScrollService);
  protected readonly open = signal(false);
  protected readonly motion = signal(true);
  protected readonly links = [
    { id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' }, { id: 'work', label: 'Projects' },
    { id: 'services', label: 'Services' }, { id: 'experience', label: 'Experience' }, { id: 'hire', label: 'Contact' },
  ];

  constructor() {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) document.documentElement.dataset['theme'] = saved;
      if (localStorage.getItem('motion') === 'off') this.motion.set(false);
    } catch { /* storage unavailable */ }
    document.documentElement.dataset['motion'] = this.motion() ? 'on' : 'off';
  }

  toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset['theme'] === 'light' ? 'dark' : 'light';
    root.dataset['theme'] = next;
    try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
  }

  toggleMotion() {
    const next = !this.motion();
    try {
      localStorage.setItem('motion', next ? 'on' : 'off');
    } catch (error) {
      console.error('Could not save the motion preference.', error);
      return;
    }
    document.documentElement.dataset['motion'] = next ? 'on' : 'off';
    location.reload();
  }
}
