import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { JardinAziz } from './jardin.model';
import { Observable, catchError, map, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class JardinService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/jardins';
  private readonly jardinsSignal = signal<JardinAziz[]>([]);

  readonly jardins = this.jardinsSignal.asReadonly();

  loadAll(): Observable<JardinAziz[]> {
    return this.http.get<BackendJardin[]>(this.apiUrl).pipe(
      map((items) => items.map((item) => this.fromBackend(item))),
      tap((items) => this.jardinsSignal.set(items)),
      catchError(() => {
        this.jardinsSignal.set([]);
        return of([]);
      })
    );
  }

  getById(id: string): Observable<JardinAziz> {
    return this.http
      .get<BackendJardinResponse>(`${this.apiUrl}/${id}`)
      .pipe(map((response) => this.fromBackend(response.jardin)));
  }

  create(jardin: JardinAziz): Observable<unknown> {
    return this.http.post(this.apiUrl, this.toBackend(jardin)).pipe(tap(() => this.refreshAll()));
  }

  update(id: string, payload: Omit<JardinAziz, 'id'>): Observable<unknown> {
    return this.http.put(`${this.apiUrl}/${id}`, this.toBackend({ id, ...payload })).pipe(tap(() => this.refreshAll()));
  }

  delete(id: string): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.jardinsSignal.update((current) => current.filter((jardin) => jardin.id !== id)))
    );
  }

  private refreshAll(): void {
    this.loadAll().subscribe();
  }

  private fromBackend(item: BackendJardin): JardinAziz {
    return {
      id: String(item.id),
      adresse: item.adresse,
      surface: Number(item.surface),
      date_entretien: item.dateEntretien ? new Date(item.dateEntretien) : new Date(),
      status: !!item.statut
    };
  }

  private toBackend(jardin: JardinAziz | Omit<JardinAziz, 'id'>): BackendJardinPayload {
    return {
      adresse: jardin.adresse,
      surface: Number(jardin.surface),
      dateEntretien: jardin.date_entretien ? this.formatDate(jardin.date_entretien) : null,
      statut: jardin.status
    };
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}

interface BackendJardin {
  id: number;
  adresse: string;
  surface: number;
  dateEntretien: string | null;
  statut: number | boolean;
}

interface BackendJardinResponse {
  success: boolean;
  jardin: BackendJardin;
}

interface BackendJardinPayload {
  adresse: string;
  surface: number;
  dateEntretien: string | null;
  statut: boolean;
}
