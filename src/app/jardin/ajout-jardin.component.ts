import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { JardinService } from './jardin.service';
import { JardinAziz } from './jardin.model';

@Component({
  selector: 'app-ajout-jardin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <section class="container">
      <h1 class="title">Ajout jardin</h1>

      <form class="form-card" [formGroup]="form" (ngSubmit)="submit()">
        <label for="adresse">Adresse</label>
        <input id="adresse" type="text" formControlName="adresse" placeholder="Ex: Rue Habib Bourguiba" />
        <small *ngIf="isInvalid('adresse')">Adresse obligatoire (minimum 5 caractères)</small>

        <label for="surface">Surface</label>
        <input id="surface" type="number" formControlName="surface" placeholder="Ex: 150" />
        <small *ngIf="isInvalid('surface')">Surface obligatoire, positive et minimum 50</small>

        <label for="date_entretien">Date d'entretien</label>
        <input id="date_entretien" type="date" formControlName="date_entretien" />
        <small *ngIf="isInvalid('date_entretien')">Date d'entretien obligatoire</small>

        <label class="status-row">
          <input type="checkbox" formControlName="status" />
          Actif
        </label>

        <div class="actions">
          <button class="btn primary" type="submit">Enregistrer</button>
          <a class="btn ghost" routerLink="/jardins">Annuler</a>
        </div>
      </form>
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

    .form-card {
      background: #fff;
      border: 1px solid #e5e7eb;
      border-radius: 0.8rem;
      box-shadow: 0 10px 20px rgba(2, 6, 23, 0.05);
      padding: 1rem;
      display: grid;
      gap: 0.55rem;
    }

    label {
      font-weight: 600;
      color: #334155;
      margin-top: 0.2rem;
    }

    input[type="text"],
    input[type="number"],
    input[type="date"] {
      border: 1px solid #cbd5e1;
      border-radius: 0.5rem;
      padding: 0.6rem 0.7rem;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
      background: #fff;
    }

    input[type="text"]:focus,
    input[type="number"]:focus,
    input[type="date"]:focus {
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
    }

    small {
      color: #b91c1c;
      font-size: 0.78rem;
      margin-top: -0.2rem;
    }

    .status-row {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      margin-top: 0.4rem;
      color: #334155;
    }

    .actions {
      display: flex;
      gap: 0.65rem;
      margin-top: 0.9rem;
      align-items: center;
    }

    .btn {
      text-decoration: none;
      border-radius: 0.5rem;
      padding: 0.55rem 0.9rem;
      border: 1px solid transparent;
      font-weight: 600;
      cursor: pointer;
    }

    .btn.primary {
      background: #2563eb;
      color: #fff;
    }

    .btn.primary:hover {
      background: #1d4ed8;
    }

    .btn.ghost {
      border-color: #cbd5e1;
      background: #fff;
      color: #0f172a;
    }
  `
})
export class AjoutJardinComponent {
  private readonly fb = inject(FormBuilder);
  private readonly jardinService = inject(JardinService);
  private readonly router = inject(Router);

  readonly form = this.fb.nonNullable.group({
    adresse: ['', [Validators.required, Validators.minLength(5)]],
    surface: [50, [Validators.required, Validators.min(50)]],
    date_entretien: ['', [Validators.required]],
    status: [false]
  });

  isInvalid(controlName: 'adresse' | 'surface' | 'date_entretien'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const payload: JardinAziz = {
      id: '',
      adresse: value.adresse.trim(),
      surface: Number(value.surface),
      date_entretien: new Date(value.date_entretien),
      status: value.status
    };

    this.jardinService.create(payload).subscribe({
      next: () => this.router.navigate(['/jardins'])
    });
  }
}
