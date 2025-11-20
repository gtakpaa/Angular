import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Emprunt } from '../../../app/models/emprunt';
import { Personne } from '../../../app/models/personne';
import { EmpruntService } from '../../../app/service/emprunt.service';
import { PersonneService } from '../../../app/service/personne.service';
import { LivreService } from '../../../app/service/livre.service';

@Component({
  selector: 'app-emprunts-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})

export class EmpruntListComponent implements OnInit {
  emprunts: Emprunt[] = [];
  personnes: any[] = [];  // Liste des personnes
  livres: any[] = [];  // Liste des livres
  images = "./images/update.png";
  imagesd = "./images/delete.png";

  constructor(
    private empruntService: EmpruntService,
    private personneService: PersonneService,  // Service pour récupérer les personnes
    private livreService: LivreService,  // Service pour récupérer les livres
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEmprunts();
    this.loadPersonnes();
    this.loadLivres();
  }

  loadEmprunts(): void {
    this.empruntService.getEmprunts().subscribe({
      next: (data) => {
        this.emprunts = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des emprunts', err);
      }
    });
  }

  loadPersonnes(): void {
    this.personneService.getPersonnes().subscribe({
      next: (data) => {
        this.personnes = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des personnes', err);
      }
    });
  }

  loadLivres(): void {
    this.livreService.getLivres().subscribe({
      next: (data) => {
        this.livres = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des livres', err);
      }
    });
  }

  getPersonneName(personneId: number): string {
    const personne = this.personnes.find(p => p.id === personneId);
    return personne ? personne.nom : 'Inconnu'; // Retourne le nom de la personne ou 'Inconnu' si non trouvé
  }

  getLivreTitle(livreId: number): string {
    const livre = this.livres.find(l => l.id === livreId);
    return livre ? livre.titre : 'Inconnu'; // Retourne le titre du livre ou 'Inconnu' si non trouvé
  }

  confirmDelete(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet emprunt ?')) {
      this.deleteEmprunt(id);
    }
  }

  deleteEmprunt(id: number): void {
    this.empruntService.deleteEmprunt(id).subscribe({
      next: () => {
        this.loadEmprunts(); // Recharger la liste après suppression
      },
      error: (err) => {
        console.error('Erreur lors de la suppression de l\'emprunt', err);
      }
    });
  }
}