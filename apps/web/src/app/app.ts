import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PreviewState } from './core/preview-state';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  readonly preview = inject(PreviewState);
  readonly menuOpen = signal(false);
  skipToContent(event: Event) {
    event.preventDefault();
    const main = document.getElementById('main');
    main?.focus();
    main?.scrollIntoView();
  }
  @HostListener('document:keydown.escape')
  closeMenu() {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      document.querySelector<HTMLButtonElement>('.menu-button')?.focus();
    }
  }
  toggleMenu() {
    this.menuOpen.update((value) => !value);
  }
  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.menuOpen.set(false);
      });
  }
}
