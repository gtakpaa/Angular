import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Emprunt } from '../../../app/models/emprunt';
import { Personne } from '../../../app/models/personne';
import { Livre } from '../../../app/models/livre';
import { EmpruntService } from '../../../app/service/emprunt.service';
import { PersonneService } from '../../../app/service/personne.service';
import { LivreService } from '../../../app/service/livre.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})



export class EmpruntCreateComponent implements OnInit {
  emprunt: Emprunt = {
    id: 0,
    personneId: 0,
    livreId: 0,
    dateEmprunt: '',
    dateRetour: ''
  };

  personnes: Personne[] = [];  // Liste des personnes
  livres: Livre[] = [];  // Liste des livres
  errorMessage: string = '';

  constructor(
    private empruntService: EmpruntService,
    private personneService: PersonneService,  // Injection du service Personne
    private livreService: LivreService,  // Injection du service Livre
    private router: Router
  ) {}

  ngOnInit(): void {
    // Récupérer la liste des personnes
    this.personneService.getPersonnes().subscribe({
      next: (data) => {
        this.personnes = data;  // Assigner les personnes récupérées
      },
      error: (err) => {
        console.error('Erreur lors du chargement des personnes', err);
      }
    });

    // Récupérer la liste des livres
    this.livreService.getLivres().subscribe({
      next: (data) => {
        this.livres = data;  // Assigner les livres récupérés
      },
      error: (err) => {
        console.error('Erreur lors du chargement des livres', err);
      }
    });
  }

  createEmprunt(form: NgForm): void {
    if (this.emprunt.dateRetour <= this.emprunt.dateEmprunt) {
      this.errorMessage = 'La date de retour doit être postérieure à la date d\'emprunt.';
      return;
    }

    this.errorMessage = '';  // Réinitialiser le message d'erreur

    this.empruntService.createEmprunt(this.emprunt).subscribe({
      next: () => {
        this.router.navigate(['/emprunts']);
      },
      error: (err) => {
        console.error('Erreur lors de la création de l\'emprunt', err);
        this.errorMessage = 'Une erreur est survenue lors de la création de l\'emprunt. Veuillez réessayer.';
      }
    });
  }
}