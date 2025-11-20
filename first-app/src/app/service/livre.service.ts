import { Injectable } from '@angular/core';
import { Livre } from '../models/livre';
import { HttpClient, HttpClientModule, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LivreService {

  // private livres: Livre[] = [
  //   { id: 1, titre: 'Le Petit Prince', auteur: 'Antoine de Saint-Exupéry', disponible: true },
  //   { id: 2, titre: '. À la recherche du temps perdu - Intégrale ', auteur: 'sarata', disponible: false },
  //   { id: 3, titre: ' Demande à la poussière ', auteur: 'crepin', disponible: true },
  // ];

  constructor(private http:HttpClient) {
   }

  private url:string='http://localhost:5000/livres';


  // Récupérer tous les livres (Read)
  // getLivres(): Livre[] {
  //   return this.livres;
  // }
 

  // Récupérer un livre par son ID (Read)
  // getLivreById(id: number): Livre | undefined {
  //   return this.livres.find((livre) => livre.id === id);
  // }



  // Ajouter un livre (Create)
  // createLivre(livre: Livre): void {
  //   this.livres.push(livre);
  // }

  // Mettre à jour un livre (Update)
  // updateLivreById(id: number, updatedLivre: Partial<Livre>): void {
  //   const livre = this.getLivreById(id);
  //   if (livre) {
  //     Object.assign(livre, updatedLivre); // Met à jour les propriétés du livre
  //   }
  // }

  // Supprimer un livre (Delete)
  // deleteLivreById(id: number): void {
  //   this.livres = this.livres.filter((livre) => livre.id !== id);
  // }








  getLivres(): Observable<Livre[]> {
    console.log("hhhhhhhhhhhhhhhhhhh");
    
    return this.http.get<Livre[]>(this.url).pipe(
      catchError(this.handleError)
    )
  }

  getLivreById(id: number): Observable<Livre> {
    return this.http.get<Livre>(this.url+`/${id}`).pipe(
      catchError(this.handleError)
    )
  }

  createLivre(livre: Livre): Observable<Livre> {
    console.log("llallallalallalaalalalallalalallal");
    return this.http.post<Livre>(this.url, livre).pipe(
      catchError(this.handleError)
    )
  }


  updateLivreById(id: number, updatedLivre: Livre): Observable<Livre> {

    return this.http.put<Livre>(`${this.url}/${id}`, updatedLivre).pipe(
      catchError(this.handleError)
    )
  }


  deleteLivreById(id: number): Observable<void> {

    return this.http.delete<void>(`${this.url}/${id}`).pipe(
      catchError(this.handleError)
    )
  }

  private handleError(error:HttpErrorResponse){
    console.error('erreur Http : ', error);
    return throwError('une erreur est produite. Veuillez reessayer');
  }
}
