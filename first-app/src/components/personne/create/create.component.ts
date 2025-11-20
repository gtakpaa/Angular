import { Component } from '@angular/core';
import { Personne } from '../../../app/models/personne';
import { PersonneService } from '../../../app/service/personne.service';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [
    RouterOutlet,
    AsyncPipe,
    CommonModule,
    HttpClientModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class PersonneCreateComponent {


      personne:Personne={
        id:0,
        status:'élève',
        nom:"",
        prenom:""
      }
  
    constructor(
      private personneService:PersonneService,
      private router:Router
    ){}

    createPersonne():void{

      this.personneService.createPersonne(this.personne).subscribe({
        next:()=>{
          this.router.navigate(["/personnes"]);
        },
        error:(err)=>{
          console.error('Erreur lors de la creatio du personne', err);
        }
      })
    }

}
