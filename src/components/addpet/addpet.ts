import { Component } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { AddPet } from '../../interceptors/services/add-pet';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-addpet',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, FormsModule],
  templateUrl: './addpet.html',
  styleUrl: './addpet.css',
})
export class Addpet {
  constructor(private api: AddPet) {}

  pet = {
    category: "",
    name: "",
    photoUrls: "",
    tags: "",
    status: ""
  };

  // Submit Function
  addPet() {
    this.api.addPet(this.pet).subscribe(res => {
      console.log("Saved:", res);
      alert("Pet Added Successfully");

      // reset form
      this.pet = {
        category: "",
        name: "",
        photoUrls: "",
        tags: "",
        status: ""
      };
    });
  }
}
