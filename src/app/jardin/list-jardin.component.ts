import { DatePipe, NgIf } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JardinService } from './jardin.service';

@Component({
  selector: 'app-list-jardin',
  standalone: true,
  imports: [RouterLink, DatePipe, NgIf],
  template: `
    <section class="container">
      <header class="header">
        <h1 class="title">Liste des jardins</h1>
        <a class="add-link" routerLink="/jardins/ajouter">Ajouter un jardin</a>
      </header>

      <p class="empty-state" *ngIf="jardinService.jardins().length === 0">Aucun jardin enregistré.</p>

      <div class="table-wrap" *ngIf="jardinService.jardins().length > 0">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Adresse</th>
              <th>Surface</th>
              <th>Date entretien</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (jardin of jardinService.jardins(); track jardin.id) {
              <tr>
                <td class="id-cell">#{{ jardin.id }}</td>
                <td>{{ jardin.adresse }}</td>
                <td>{{ jardin.surface }}</td>
                <td>{{ jardin.date_entretien | date: 'yyyy-MM-dd' }}</td>
                <td>
                  <span class="status" [class.active]="jardin.status" [class.inactive]="!jardin.status">
                    {{ jardin.status ? 'Actif' : 'Inactif' }}
                  </span>
                </td>
                <td class="actions">
                  <a class="action-link" [routerLink]="['/jardins', jardin.id]">Détail</a>
                  <a class="action-link" [routerLink]="['/jardins', jardin.id, 'modifier']">Modifier</a>
                  <button class="danger" type="button" (click)="delete(jardin.id)">Supprimer</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>
  `,
  styles: `
    .container {
      max-width: 1100px;
      margin: 2.2rem auto;
      padding: 0 1rem;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      gap: 1rem;
    }

    .title {
      margin: 0;
      font-size: 1.65rem;
      font-weight: 700;
      color: #0f172a;
    }

    .add-link {
      text-decoration: none;
      background: #2563eb;
      color: #fff;
      padding: 0.55rem 0.9rem;
      border-radius: 0.5rem;
      font-weight: 600;
      transition: background 0.2s ease;
    }

    .add-link:hover {
      background: #1d4ed8;
    }

    .empty-state {
      background: #fff;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      padding: 1rem;
      color: #6b7280;
    }

    .table-wrap {
      background: #fff;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      overflow: hidden;
      box-shadow: 0 8px 20px rgba(2, 6, 23, 0.05);
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th,
    td {
      padding: 0.8rem;
      border-bottom: 1px solid #f1f5f9;
      text-align: left;
      vertical-align: middle;
    }

    th {
      background: #f8fafc;
      font-size: 0.88rem;
      color: #334155;
      font-weight: 700;
    }

    .id-cell {
      font-weight: 700;
      color: #334155;
    }

    .status {
      display: inline-flex;
      align-items: center;
      border-radius: 999px;
      padding: 0.2rem 0.55rem;
      font-size: 0.8rem;
      font-weight: 700;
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
      display: flex;
      gap: 0.5rem;
      align-items: center;
      flex-wrap: wrap;
    }

    .action-link,
    button {
      text-decoration: none;
      border: 1px solid #cbd5e1;
      background: #fff;
      color: #1e293b;
      border-radius: 0.45rem;
      padding: 0.35rem 0.6rem;
      font-size: 0.85rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .action-link:hover,
    button:hover {
      border-color: #94a3b8;
      background: #f8fafc;
    }

    .danger {
      border-color: #fecaca;
      color: #b91c1c;
    }

    .danger:hover {
      background: #fef2f2;
      border-color: #fca5a5;
    }
  `
})
export class ListJardinComponent implements OnInit {
  readonly jardinService = inject(JardinService);

  ngOnInit(): void {
    this.jardinService.loadAll().subscribe();
  }

  delete(id: string): void {
    this.jardinService.delete(id).subscribe();
  }
}
