import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addpet } from './addpet';

describe('Addpet', () => {
  let component: Addpet;
  let fixture: ComponentFixture<Addpet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addpet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Addpet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
