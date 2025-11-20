import { Routes } from '@angular/router';
// import { LivreComponent } from './components/livre/livre.component';
import { LivreCreateComponent } from '../components/livre/create/create.component';
import { LivreUpdateComponent } from '../components/livre/update/update.component';
import { LivreListComponent } from '../components/livre/list/list.component';
import { EmpruntListComponent } from '../components/emprunt/list/list.component';
import { EmpruntCreateComponent } from '../components/emprunt/create/create.component';
import { EmpruntUpdateComponent } from '../components/emprunt/update/update.component';
import { PersonneListComponent } from '../components/personne/list/list.component';
import { PersonneCreateComponent } from '../components/personne/create/create.component';
import { PersonneUpdateComponent } from '../components/personne/update/update.component';

export const routes: Routes = [

    { path: 'livres', component: LivreListComponent },
    { path: 'livres/create', component: LivreCreateComponent },
    { path: 'livres/update/:id', component: LivreUpdateComponent },

    { path: 'emprunts', component: EmpruntListComponent },
    { path: 'emprunts/create', component: EmpruntCreateComponent },
    { path: 'emprunts/update/:id', component: EmpruntUpdateComponent },

    { path: 'personnes', component: PersonneListComponent },
    { path: 'personnes/create', component: PersonneCreateComponent },
    { path: 'personnes/update/:id', component: PersonneUpdateComponent },

];
