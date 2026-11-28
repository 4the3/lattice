import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PreviewState } from '../core/preview-state';
@Component({ imports: [RouterLink], templateUrl: './lesson.html' })
export class Lesson {
  readonly preview = inject(PreviewState);
  readonly answers = [
    { id: 'interface', label: 'Whether she can see a link to it' },
    { id: 'policy', label: 'Whether the server’s permission policy allows her access' },
    { id: 'identifier', label: 'Whether the document ID is difficult to guess' },
  ];
  readonly answer = signal<string | null>(null);
  readonly explanation = signal(false);
}
