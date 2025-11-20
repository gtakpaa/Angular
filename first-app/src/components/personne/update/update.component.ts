import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Personne } from '../../../app/models/personne';
import { PersonneService } from '../../../app/service/personne.service';
import { ActivatedRoute, Router } from '@angular/router';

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
export class PersonneUpdateComponent {



  personne:Personne={
    id:0,
    status:'élève',
    nom:"",
    prenom:""
  }

  constructor(
    private route:ActivatedRoute,
    private personneService:PersonneService,
    private router:Router
  ){}

  ngOnInit(): void {
      const id=this.route.snapshot.params['id'];
      this.personneService.getPersonne(id).subscribe({
        next:(data)=>{
          this.personne=data;
        },
        error:(err)=>{
          console.error("Erreur lors du chargemet du livre", err);
        }
      })
  }

  updatePersonne():void{
    // this.personne.disponible=this.livre.disponible===true;
    this.personneService.updatePersonne(this.personne.id, this.personne).subscribe({
      next:()=>{
        this.router.navigate(['/personnes'])
      },
      error:(err)=>{
        console.error('Erreur lors de la mise a jour de la personne', err); 
      }
    })
  }

  



}
