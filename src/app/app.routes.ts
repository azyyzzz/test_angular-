import { Routes } from '@angular/router';
import { AjoutJardinComponent } from './jardin/ajout-jardin.component';
import { DetailJardinComponent } from './jardin/detail-jardin.component';
import { ListJardinComponent } from './jardin/list-jardin.component';
import { ModifierJardinComponent } from './jardin/modifier-jardin.component';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'jardins' },
	{ path: 'jardins', component: ListJardinComponent },
	{ path: 'jardins/ajouter', component: AjoutJardinComponent },
	{ path: 'jardins/:id', component: DetailJardinComponent },
	{ path: 'jardins/:id/modifier', component: ModifierJardinComponent },
	{ path: '**', redirectTo: 'jardins' }
];
