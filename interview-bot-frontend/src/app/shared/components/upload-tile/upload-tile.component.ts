import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-upload-tile',
  standalone: true,
  template: `
    <article class="tile">
      <header>
        <h3>{{ title() }}</h3>
        <span>{{ formats() }}</span>
      </header>
      <p>{{ hint() }}</p>
      <button type="button">Add File</button>
    </article>
  `,
  styles: [
    `
      .tile {
        border-radius: 1rem;
        padding: 1rem;
        border: 1px solid rgba(172, 207, 235, 0.3);
        background: linear-gradient(135deg, rgba(14, 32, 52, 0.9), rgba(8, 22, 36, 0.9));
        display: grid;
        gap: 0.8rem;
        transition: transform 180ms ease, border-color 180ms ease;
      }

      .tile:hover {
        transform: translateY(-2px);
        border-color: rgba(255, 194, 71, 0.65);
      }

      header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 0.8rem;
      }

      h3 {
        margin: 0;
        color: #eff7ff;
        font: 650 0.95rem/1.2 'Space Grotesk', sans-serif;
      }

      span,
      p {
        margin: 0;
        color: #8fa8bc;
        font: 500 0.8rem/1.35 'Space Grotesk', sans-serif;
      }

      button {
        border: 1px dashed rgba(127, 214, 210, 0.55);
        background: rgba(8, 31, 49, 0.8);
        color: #d2e5f7;
        font: 600 0.8rem/1 'Space Grotesk', sans-serif;
        border-radius: 0.7rem;
        padding: 0.55rem 0.8rem;
        cursor: pointer;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UploadTileComponent {
  readonly title = input.required<string>();
  readonly formats = input.required<string>();
  readonly hint = input.required<string>();
}
