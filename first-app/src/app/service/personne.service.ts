import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Personne } from '../models/personne';

@Injectable({
  providedIn: 'root'
})
export class PersonneService {
  private apiUrl = 'http://localhost:5000/personnes';

  constructor(private http: HttpClient) {}

  getPersonnes(): Observable<Personne[]> {
    return this.http.get<Personne[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  getPersonne(id: number): Observable<Personne> {
    return this.http.get<Personne>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  createPersonne(personne: Personne): Observable<Personne> {
    return this.http.post<Personne>(this.apiUrl, personne).pipe(
      catchError(this.handleError)
    );
  }

  updatePersonne(id: number, personne: Personne): Observable<Personne> {
    return this.http.put<Personne>(`${this.apiUrl}/${id}`, personne).pipe(
      catchError(this.handleError)
    );
  }

  deletePersonne(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    console.error('Erreur HTTP:', error);
    return throwError('Une erreur s\'est produite. Veuillez réessayer.');
  }
}