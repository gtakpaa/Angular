import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { PersonneService } from '../../../app/service/personne.service';
import { Personne } from '../../../app/models/personne';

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
export class PersonneListComponent implements OnInit {

  image1:string="public/images/imaga1.jpeg";
  image2:string="public/images/imaga2.jpeg";

  filteredPersonnes:Personne[]=[]

  personnes:Personne[]=[]

  searcheTerm:string="";

  constructor(
    private personneService:PersonneService,
    private router:Router
  ){}


  ngOnInit(): void {
      this.loadPersonne()
  }

  updateFilter():void{
    this.filteredPersonnes=this.personnes.filter(personne=>{
      personne.nom.toLowerCase().includes(this.searcheTerm.toLowerCase()) ||
      personne.prenom.toLowerCase().includes(this.searcheTerm.toLowerCase())
    });  }
  

  loadPersonne(): void {
    console.log("lllllllllllllllllllllllllllllllll");
    
    this.personneService.getPersonnes().subscribe({
      next:(data)=>{
        this.personnes=data;
        this.updateFilter();
      },
      error:(err)=>{
        console.log("erreur lors du chargement", err);
        
      }
    })
  }

  confirmDelete(id:number):void{
    if(confirm('Etes-vous sur de vouloir suprimer ce ivre ?')){
      this.deletePersonne(id)
    }
  }

  deletePersonne(id: number):void {
    this.personneService.deletePersonne(id).subscribe({
      next:()=>{
        this.loadPersonne()
      },
      error: (err)=>{
        console.error("Erreur lors de la suppression de la personne ", err);
      }
    })
  }

}
