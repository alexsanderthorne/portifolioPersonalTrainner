import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonalTrainerComponent } from './personal-trainer/personal-trainer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PersonalTrainerComponent],
  template: `
    <app-personal-trainer></app-personal-trainer>
  `,
  styles: [`
    :host {
      display: block;
      margin: 0;
      padding: 0;
    }
  `]
})
export class AppComponent {
  title = 'landing-page-personal';
}