import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-question-card',
  standalone: true,
  template: `
    <article class="question">
      <header>
        <span>{{ category() }}</span>
        <small>{{ level() }}</small>
      </header>
      <p>{{ question() }}</p>
    </article>
  `,
  styles: [
    `
      .question {
        border-radius: 1rem;
        padding: 1rem;
        background: rgba(7, 20, 33, 0.86);
        border: 1px solid rgba(160, 195, 227, 0.3);
        display: grid;
        gap: 0.8rem;
      }

      header {
        display: flex;
        justify-content: space-between;
        gap: 0.8rem;
      }

      span {
        color: #7fd6d2;
        font: 700 0.72rem/1 'Space Grotesk', sans-serif;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      small {
        color: #ffc247;
        font: 600 0.72rem/1 'Space Grotesk', sans-serif;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }

      p {
        margin: 0;
        color: #d4e8fb;
        font: 500 0.9rem/1.45 'Space Grotesk', sans-serif;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QuestionCardComponent {
  readonly category = input.required<string>();
  readonly level = input.required<string>();
  readonly question = input.required<string>();
}
