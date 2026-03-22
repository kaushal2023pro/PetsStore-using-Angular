import { TestBed } from '@angular/core/testing';

import { DeletePet } from './delete-pet';

describe('DeletePet', () => {
  let service: DeletePet;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeletePet);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
