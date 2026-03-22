import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Pet, PetResponse } from '../../interceptors/services/pet';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Observable } from 'rxjs';
import { DeletePet } from '../../interceptors/services/delete-pet';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-getpets',
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterModule],
  standalone: true,
  templateUrl: './getpets.html',
  styleUrl: './getpets.css',
})

export class Getpets {
  /* ✅ Observable for async pipe */
  data$!: Observable<PetResponse>;

  constructor(private api: Pet, private deleteApi: DeletePet) { }

  ngOnInit() {
    this.data$ = this.api.getData();

    // to log array of object
    this.api.getData().subscribe(res => {
      console.log(res);
    });
  }

  // Delete Pet function
  deletePet(id: String) {
    if (confirm("Do you want to delete this pet?")) {

      this.deleteApi.deletePet(id).subscribe({
        next: (res: any) => {
          console.log("Deleted Successfully", res);
          alert("Pet Deleted Successfully");

          // refresh list after delete
          this.data$ = this.api.getData();
        },
        error: (err: any) => {
          console.log(err);
          alert("Error deleting pet");
        }
      })
    }
  }

  // Update Pet function
  updatePet(id: String) {
    console.log("UPDATE PET ID IS:", id);
  }
}
