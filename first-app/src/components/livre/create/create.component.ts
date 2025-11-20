import { Component } from '@angular/core';
import { Livre } from '../../../app/models/livre';
import { LivreService } from '../../../app/service/livre.service';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { FormsModule, NgModel } from '@angular/forms';
import { AsyncPipe, CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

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
export class LivreCreateComponent  {

  livre:Livre={
      id:0,
      auteur:"",
      disponible:true,
      titre:""
    }
  
    constructor(
      private livreService:LivreService,
      private router:Router
    ){}

    createLivre():void{
      console.log("fffffffffffffffffffffffffff");
      
      this.livre.disponible==this.livre.disponible===true;
      this.livreService.createLivre(this.livre).subscribe({
        next:()=>{
          this.router.navigate(["/livres"]);
        },
        error:(err)=>{
          console.error('Erreur lors de la creatio du livre', err);
        }
      })
    }

}
