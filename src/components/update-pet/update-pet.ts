import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatFormField, MatSelectModule } from '@angular/material/select';
import { Observable } from 'rxjs';
import { Getpet } from '../../interceptors/services/getpet';
import { ActivatedRoute } from '@angular/router';
import { PetResponse } from '../../interceptors/services/pet';

@Component({
  selector: 'app-update-pet',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, FormsModule],
  templateUrl: './update-pet.html',
  styleUrl: './update-pet.css',
})
export class UpdatePet {
  /* ✅ Observable for async pipe */
  data$!: Observable<PetResponse>;

  pet = {
    name: "demopet",
    category: "dog",
    photoUrls: "image",
    tags: "good",
    status: "available",
  }

  constructor(private api: Getpet, private route: ActivatedRoute) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id")!;

    this.data$ = this.api.getData(id);

    this.api.getData(id).subscribe(res => {
      console.log(res);
      this.pet = res;
    })
  }
}
