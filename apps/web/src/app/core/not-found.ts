import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  template: `<section class="page">
    <p class="eyebrow">404</p>
    <h1>That page isn't here.</h1>
    <p>Return to the curriculum to explore the prototype.</p>
    <a class="button primary" routerLink="/curriculum">Open curriculum</a>
  </section>`,
})
export class NotFound {}
