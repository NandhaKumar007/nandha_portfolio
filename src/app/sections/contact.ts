import { Component, computed, signal } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { PROFILE } from '../data';

@Component({
  selector: 'app-contact',
  imports: [RevealDirective],
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly me = PROFILE;
  protected readonly options = [
    'A new web application',
    'API, database or performance work',
    'Payments or third-party integrations',
    'Freelance collaboration',
    'A full-time opportunity',
    'Something else',
  ];
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly need = signal(this.options[0]);
  protected readonly details = signal('');
  protected readonly prepared = signal(false);
  protected readonly feedback = signal<{ type: 'success' | 'error'; message: string } | null>(null);
  protected readonly message = computed(() =>
    `Hi Nandha,\n\nI'm ${this.name().trim()}.\nEmail: ${this.email().trim()}\nProject: ${this.need()}.\n\n${this.details().trim()}`);
  protected readonly whatsapp = computed(() => `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(this.message())}`);
  protected readonly mail = computed(() =>
    `mailto:${PROFILE.email}?subject=${encodeURIComponent(this.need())}&body=${encodeURIComponent(this.message())}`);

  submit(event: SubmitEvent) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;
    if (!form.checkValidity()) {
      this.prepared.set(false);
      this.feedback.set({ type: 'error', message: 'Please complete the required fields with a valid email address.' });
      form.reportValidity();
      return;
    }
    this.prepared.set(true);
    this.feedback.set({
      type: 'success',
      message: 'Your message is ready. Choose WhatsApp or email below to send it.',
    });
  }

  async copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      this.feedback.set({ type: 'success', message: 'Copied to your clipboard.' });
    } catch {
      this.feedback.set({ type: 'error', message: 'Could not copy. Please select the text and copy it.' });
    }
  }
}
