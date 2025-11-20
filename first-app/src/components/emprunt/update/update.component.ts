import { Component, OnInit } from '@angular/core';
import { Emprunt } from '../../../app/models/emprunt';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { EmpruntService } from '../../../app/service/emprunt.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update',
  standalone: true,
  imports: [
    FormsModule,
    RouterModule,
    RouterLink,
    CommonModule
  ],
  templateUrl: './update.component.html',
  styleUrl: './update.component.css'
})

export class EmpruntUpdateComponent implements OnInit {
  emprunt: Emprunt = {
    id: 0,
    personneId: 0,
    livreId: 0,
    dateEmprunt: '',
    dateRetour: ''
  };

  constructor(
    private route: ActivatedRoute,
    private empruntService: EmpruntService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.empruntService.getEmprunt(id).subscribe(data => {
      this.emprunt = data;
    });
  }

  updateEmprunt(): void {
    this.empruntService.updateEmprunt(this.emprunt.id, this.emprunt).subscribe(() => {
      this.router.navigate(['/emprunts']);
    });
  }
}