import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DeletePet {
  constructor(private http: HttpClient) { }

  deletePet(petId: String): Observable<any> {
    return this.http.delete(`http://localhost:5000/pet/${petId}`);
  }
}
