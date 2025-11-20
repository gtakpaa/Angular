import { NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Livre } from '../../../app/models/livre';
import { ActivatedRoute, Router } from '@angular/router';
import { LivreService } from '../../../app/service/livre.service';

@Component({
  selector: 'app-update',
  standalone: true,
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './update.component.html',
  styleUrl: './update.component.css'
})
export class LivreUpdateComponent implements OnInit {

  livre:Livre={
    id:0,
    auteur:"",
    disponible:true,
    titre:""
  }

  constructor(
    private route:ActivatedRoute,
    private livreService:LivreService,
    private router:Router
  ){}

  ngOnInit(): void {
      const id=this.route.snapshot.params['id'];
      this.livreService.getLivreById(id).subscribe({
        next:(data)=>{
          this.livre=data;
        },
        error:(err)=>{
          console.error("Erreur lors du chargemet du livre", err);
        }
      })
  }

  updateLivre():void{
    this.livre.disponible=this.livre.disponible===true;
    this.livreService.updateLivreById(this.livre.id, this.livre).subscribe({
      next:()=>{
        this.router.navigate(['/livres'])
      },
      error:(err)=>{
        console.error('Erreur lors de la mise a jour du livre', err); 
      }
    })
  }

  



}
