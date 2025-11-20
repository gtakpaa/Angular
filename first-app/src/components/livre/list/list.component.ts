import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { error } from 'console';
import { Livre } from '../../../app/models/livre';
import { LivreService } from '../../../app/service/livre.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class LivreListComponent implements OnInit {

  livres:Livre[]=[]

  constructor(
    private livreService:LivreService,
    private router:Router
  ){}

  

  ngOnInit(): void {
      this.loadLivres()
  }

  loadLivres(): void {
    console.log("lllllllllllllllllllllllllllllllll");
    
    this.livreService.getLivres().subscribe({
      next:(data)=>{
        this.livres=data
      },
      error:(err)=>{
        console.log("erreur lors du chargement", err);
        
      }
    })
  }

  confirmDelete(id:number):void{
    if(confirm('Etes-vous sur de vouloir suprimer ce ivre ?')){
      this.deleteLivre(id)
    }
  }

  deleteLivre(id: number):void {
    this.livreService.deleteLivreById(id).subscribe({
      next:()=>{
        this.loadLivres()
      },
      error: (err)=>{
        console.error("Erreur lors de la suppression du livre ", err);
      }
    })
  }

}
