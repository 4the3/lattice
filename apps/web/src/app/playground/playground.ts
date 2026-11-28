import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PreviewState } from '../core/preview-state';
import { checks, documents, evaluate, Identity, ModelInput } from './model';
@Component({ imports: [FormsModule, RouterLink], templateUrl: './playground.html' })
export class Playground {
  readonly preview = inject(PreviewState);
  readonly documents = documents;
  readonly identity = signal<Identity>('mira');
  readonly documentId = signal('102');
  readonly enforce = signal(false);
  readonly inspector = signal('Request');
  readonly hint = signal(false);
  readonly last = signal<{ input: ModelInput; response: ReturnType<typeof evaluate> } | null>(null);
  readonly results = signal<{ policy: boolean; rows: ReturnType<typeof checks> } | null>(null);
  readonly input = computed<ModelInput>(() => ({
    identity: this.identity(),
    documentId: this.documentId(),
    enforceOwnership: this.enforce(),
  }));
  readonly stale = computed(
    () =>
      this.last() !== null && JSON.stringify(this.last()!.input) !== JSON.stringify(this.input()),
  );
  readonly selectedDoc = computed(() => documents.find((item) => item.id === this.documentId())!);
  readonly failures = computed(() => this.results()?.rows.filter((row) => !row.passed).length ?? 0);
  send() {
    this.last.set({ input: this.input(), response: evaluate(this.input()) });
  }
  runChecks() {
    const rows = checks(this.enforce());
    this.results.set({ policy: this.enforce(), rows });
    if (rows.every((row) => row.passed)) this.preview.markPractice();
  }
  reset() {
    this.identity.set('mira');
    this.documentId.set('102');
    this.enforce.set(false);
    this.last.set(null);
    this.results.set(null);
    this.hint.set(false);
    this.inspector.set('Request');
  }
}
