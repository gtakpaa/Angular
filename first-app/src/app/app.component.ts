import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import { NgModel } from '@angular/forms';
import { RouterModule } from '@angular/router';


interface User{
  id:number,
  name:string,
  email:string
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    AsyncPipe,
    CommonModule,
    HttpClientModule,
    FormsModule,
    RouterModule

  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})


export class AppComponent implements OnInit {


  users:Observable<User[]>;

  constructor(private http:HttpClient){
    this.users=this.http.get<User[]>('https://jsonplaceholder.typicode.com/users')
  }

  observable=new Observable((observer)=>{
    // observer.next(observer);
    observer.next('hello');

    observer.next('word');
    observer.next(2);
    observer.next(3);
    observer.complete();
  });

  subscription:Subscription = this.observable.subscribe((valeur)=>{
    console.log(valeur)
  })


  subscription1:Subscription = this.observable.subscribe((valeur)=>{
    console.log(valeur)
  })

  ngOnDestroy(){

  }

  private object1= new BehaviorSubject<number>(0)
  ngOnInit(): void {
      this.object1.subscribe((value:number)=>{
        console.log(`Abonnee 1: ${value}`)
      })

      this.object1.next(1)
      this.object1.next(10)

      this.object1.subscribe((value:number)=>{
        console.log(`Abonnee 1: ${value}`)
      })
  }

  compteur =new BehaviorSubject<number>(0);

  incrementer(){
    const valeurActuelle = this.compteur.value;
    this.compteur.next(valeurActuelle+1)
  }


  renitialiser(){
    this.compteur.next(0);
  }


  title = 'first-app';
  message:string= 'Kareem 18 jour il rest 12'

  taux:number=0.25;
  montant:number=5000;
  curencyCode:string='EUR'
  fontSize:number=20

  nom:string="benedict";

  names=[ 'tombol', 'touser', 'yearmer']
}
