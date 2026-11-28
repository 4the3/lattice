import { Injectable, afterNextRender, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PreviewState {
  readonly dark = signal(false);
  readonly lessonRead = signal(false);
  readonly practiceComplete = signal(false);
  readonly storageAvailable = signal(true);
  constructor() {
    afterNextRender(() => {
      try {
        this.dark.set(localStorage.getItem('lattice:theme') === 'dark');
        this.lessonRead.set(localStorage.getItem('lattice:lesson-read') === 'true');
        this.practiceComplete.set(localStorage.getItem('lattice:practice-complete') === 'true');
      } catch {
        this.storageAvailable.set(false);
      }
      this.applyTheme();
    });
  }
  toggleTheme() {
    this.dark.update((value) => !value);
    this.applyTheme();
    this.save('theme', this.dark() ? 'dark' : 'light');
  }
  markRead() {
    this.lessonRead.set(true);
    this.save('lesson-read', 'true');
  }
  markPractice() {
    this.practiceComplete.set(true);
    this.save('practice-complete', 'true');
  }
  resetProgress() {
    this.lessonRead.set(false);
    this.practiceComplete.set(false);
    this.save('lesson-read', 'false');
    this.save('practice-complete', 'false');
  }
  private applyTheme() {
    document.documentElement.dataset['theme'] = this.dark() ? 'dark' : 'light';
  }
  private save(key: string, value: string) {
    try {
      localStorage.setItem(`lattice:${key}`, value);
    } catch {
      this.storageAvailable.set(false);
    }
  }
}
