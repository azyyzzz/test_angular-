import { DatePipe, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JardinAziz } from './jardin.model';
import { JardinService } from './jardin.service';

@Component({
  selector: 'app-detail-jardin',
  standalone: true,
  imports: [RouterLink, DatePipe, NgIf],
  template: `
    <section class="container">
      <h1 class="title">Détail jardin</h1>

      <p class="not-found" *ngIf="!jardin">Jardin introuvable.</p>

      <article *ngIf="jardin" class="card">
        <div class="row"><span>ID</span><strong>#{{ jardin.id }}</strong></div>
        <div class="row"><span>Adresse</span><strong>{{ jardin.adresse }}</strong></div>
        <div class="row"><span>Surface</span><strong>{{ jardin.surface }}</strong></div>
        <div class="row"><span>Date entretien</span><strong>{{ jardin.date_entretien | date: 'yyyy-MM-dd' }}</strong></div>
        <div class="row">
          <span>Status</span>
          <strong class="status" [class.active]="jardin.status" [class.inactive]="!jardin.status">
            {{ jardin.status ? 'Actif' : 'Inactif' }}
          </strong>
        </div>
      </article>

      <div class="actions">
        <a class="btn ghost" routerLink="/jardins">Retour</a>
        <a class="btn primary" *ngIf="jardin" [routerLink]="['/jardins', jardin.id, 'modifier']">Modifier</a>
      </div>
    </section>
  `,
  styles: `
    .container {
      max-width: 620px;
      margin: 2.2rem auto;
      padding: 0 1rem;
    }

    .title {
      margin: 0 0 1rem;
      color: #0f172a;
      font-size: 1.6rem;
    }

    .not-found {
      background: #fff;
      border: 1px solid #e5e7eb;
      border-radius: 0.7rem;
      padding: 0.9rem;
      color: #6b7280;
    }

    .card {
      background: #fff;
      border: 1px solid #e5e7eb;
      padding: 0.8rem 1rem;
      border-radius: 0.75rem;
      box-shadow: 0 10px 18px rgba(2, 6, 23, 0.05);
      display: grid;
      gap: 0.55rem;
    }

    .row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      border-bottom: 1px dashed #e2e8f0;
      padding-bottom: 0.45rem;
    }

    .row:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .row span {
      color: #64748b;
      font-weight: 600;
    }

    .status {
      border-radius: 999px;
      padding: 0.2rem 0.6rem;
      font-size: 0.8rem;
    }

    .status.active {
      background: #dcfce7;
      color: #166534;
    }

    .status.inactive {
      background: #fee2e2;
      color: #991b1b;
    }

    .actions {
      margin-top: 1rem;
      display: flex;
      gap: 0.7rem;
    }

    .btn {
      text-decoration: none;
      border-radius: 0.5rem;
      padding: 0.5rem 0.9rem;
      font-weight: 600;
      border: 1px solid transparent;
    }

    .btn.ghost {
      border-color: #cbd5e1;
      color: #0f172a;
      background: #fff;
    }

    .btn.primary {
      background: #2563eb;
      color: #fff;
    }
  `
})
export class DetailJardinComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly jardinService = inject(JardinService);

  readonly id = this.route.snapshot.paramMap.get('id') ?? '';
  jardin?: JardinAziz;

  ngOnInit(): void {
    this.jardinService.getById(this.id).subscribe({
      next: (item) => {
        this.jardin = item;
      },
      error: () => {
        this.jardin = undefined;
      }
    });
  }
}
