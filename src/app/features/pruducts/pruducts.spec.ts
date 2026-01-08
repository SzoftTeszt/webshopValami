import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pruducts } from './pruducts';

describe('Pruducts', () => {
  let component: Pruducts;
  let fixture: ComponentFixture<Pruducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pruducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pruducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
