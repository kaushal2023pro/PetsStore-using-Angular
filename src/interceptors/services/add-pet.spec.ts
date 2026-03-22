import { TestBed } from '@angular/core/testing';

import { AddPet } from './add-pet';

describe('AddPet', () => {
  let service: AddPet;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddPet);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
