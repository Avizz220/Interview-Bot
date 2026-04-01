import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ActionButtonComponent } from '../../shared/components/action-button/action-button.component';
import { AppLogoComponent } from '../../shared/components/app-logo/app-logo.component';
import { QuestionCardComponent } from '../../shared/components/question-card/question-card.component';
import { UploadTileComponent } from '../../shared/components/upload-tile/upload-tile.component';

type UploadSource = {
  title: string;
  formats: string;
  hint: string;
};

type InterviewQuestion = {
  category: string;
  level: string;
  question: string;
};

@Component({
  selector: 'app-workspace-page',
  standalone: true,
  imports: [AppLogoComponent, ActionButtonComponent, UploadTileComponent, QuestionCardComponent],
  template: `
    <div class="workspace-wrap">
      <header class="workspace-top reveal-up">
        <app-app-logo subtitle="Candidate Workspace"></app-app-logo>
        <div class="actions">
          <app-action-button label="Back Home" tone="secondary" icon="<" routerLinkValue="/"></app-action-button>
          <app-action-button label="Start Mock Interview" icon=">"></app-action-button>
        </div>
      </header>

      <section class="stats reveal-up delay-1">
        @for (item of statItems; track item.label) {
          <article>
            <span>{{ item.label }}</span>
            <strong>{{ item.value }}</strong>
          </article>
        }
      </section>

      <section class="grid reveal-up delay-2">
        <article class="panel">
          <h2>Upload your profile evidence</h2>
          <p>Add files so the platform can generate deep, personalized interview questions.</p>
          <div class="tile-grid">
            @for (source of uploadSources; track source.title) {
              <app-upload-tile [title]="source.title" [formats]="source.formats" [hint]="source.hint"></app-upload-tile>
            }
          </div>
        </article>

        <article class="panel">
          <h2>Personalized question queue</h2>
          <p>Generated from your uploaded CV, projects, and certificates.</p>
          <div class="question-list">
            @for (item of questionItems; track item.question) {
              <app-question-card [category]="item.category" [level]="item.level" [question]="item.question"></app-question-card>
            }
          </div>
        </article>
      </section>
    </div>
  `,
  styleUrl: './workspace-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkspacePageComponent {
  readonly statItems = [
    { label: 'Documents analyzed', value: '14' },
    { label: 'Role tracks', value: '3' },
    { label: 'Question readiness', value: '88%' }
  ] as const;

  readonly uploadSources: UploadSource[] = [
    {
      title: 'CV / Resume',
      formats: 'PDF, DOCX',
      hint: 'Used for extracting skills, achievements, and experience depth.'
    },
    {
      title: 'Project folders',
      formats: 'ZIP, Git URL',
      hint: 'Used for architecture, implementation details, and technical choices.'
    },
    {
      title: 'Certificates',
      formats: 'PDF, PNG, JPG',
      hint: 'Used for validating claims and domain-specific strengths.'
    }
  ];

  readonly questionItems: InterviewQuestion[] = [
    {
      category: 'System Design',
      level: 'Advanced',
      question: 'Your final project uses microservices. Why did you choose that over a modular monolith, and what trade-offs did you face?'
    },
    {
      category: 'Projects',
      level: 'Intermediate',
      question: 'In your task manager project, how would you redesign the database schema to support multi-tenant organizations?'
    },
    {
      category: 'Behavioral',
      level: 'Core',
      question: 'Describe a time you handled conflicting feedback from teammates and still delivered a successful release.'
    }
  ];
}
