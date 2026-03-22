import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AddPet {
  constructor(private http: HttpClient){}
  
  addPet(data:any){
    return this.http.post("http://localhost:5000/pet", data);
  }
}
