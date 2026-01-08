import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Baseservice } from './baseservice';

describe('Baseservice', () => {
  let component: Baseservice;
  let fixture: ComponentFixture<Baseservice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Baseservice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Baseservice);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
