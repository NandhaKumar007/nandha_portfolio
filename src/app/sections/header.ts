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
  protected readonly links = [
    { id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' }, { id: 'work', label: 'Projects' },
    { id: 'services', label: 'Services' }, { id: 'experience', label: 'Experience' }, { id: 'hire', label: 'Contact' },
  ];

  constructor() {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) document.documentElement.dataset['theme'] = saved;
    } catch { /* storage unavailable */ }
  }

  toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset['theme'] === 'light' ? 'dark' : 'light';
    root.dataset['theme'] = next;
    try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
  }
}
