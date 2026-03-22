import { TestBed } from '@angular/core/testing';

import { Getpet } from './getpet';

describe('Getpet', () => {
  let service: Getpet;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Getpet);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
