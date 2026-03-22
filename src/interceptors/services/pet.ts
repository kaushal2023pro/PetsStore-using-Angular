import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// api response type
export interface PetResponse {
  pets: any[];
}

@Injectable({
  providedIn: 'root',
})

export class Pet {
  constructor(private http: HttpClient) { }

  // typed api call
  getData(): Observable<PetResponse> {
    return this.http.get<PetResponse>("http://localhost:5000/pet/findByStatus");
  }
}
