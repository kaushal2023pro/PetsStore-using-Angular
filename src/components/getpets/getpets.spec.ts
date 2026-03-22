import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Getpets } from './getpets';

describe('Getpets', () => {
  let component: Getpets;
  let fixture: ComponentFixture<Getpets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Getpets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Getpets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
