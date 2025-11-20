import { Component, OnInit } from '@angular/core';
import { LivreService } from '../../app/service/livre.service';
import { Livre } from '../../app/models/livre';
import {FormsModule} from '@angular/forms';
import { NgModel } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-livre',
  standalone: true,
  imports: [
      RouterOutlet,
      AsyncPipe,
      CommonModule,
      HttpClientModule,
      FormsModule,
  ],
  templateUrl: './livre.component.html',
  styleUrl: './livre.component.css'
})
export class LivreComponent {

  livres:Livre[]=[];
  newLivre:Livre={
    id:0,
    auteur:'',
    disponible:true,
    titre:''
  }

  selectedLivre: Livre | null =null

  constructor(private livreService:LivreService){}

  ngOnInit():void{
    this.loadLivres();
  }

  loadLivres():void{
    this.livres=this.livreService.getLivres();
  }

  addLivre():void{
    this.newLivre.id=this.livres.length+1;
    this.livreService.createLivre(this.newLivre);
    this.newLivre={
      id:0,
      titre:'',
      auteur:'',
      disponible:true
    };
    this.loadLivres
  }

  selectedLivreForUpdate(livre:Livre):void{
    this.selectedLivre={...livre};
  }

  updateLivre():void{
    if(this.selectedLivre){
      this.livreService.updateLivreById( this.selectedLivre.id, this.selectedLivre);
      this.selectedLivre=null;
      this.loadLivres();
    }
  }

  deleteLivre(id:number){
    this.livreService.deleteLivreById(id);
    this.loadLivres();
  }

}
