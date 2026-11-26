import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Alquileres } from './alquileres';

describe('Alquileres', () => {
  let component: Alquileres;
  let fixture: ComponentFixture<Alquileres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Alquileres],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Alquileres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
