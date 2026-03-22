import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PetResponse } from './pet';

@Injectable({
  providedIn: 'root',
})
export class Getpet {
  constructor(private http:HttpClient) {}

  getData(id: string): Observable<PetResponse>{
    return this.http.get<PetResponse>(`http://localhost:5000/pet/${id}`);
  }
}
