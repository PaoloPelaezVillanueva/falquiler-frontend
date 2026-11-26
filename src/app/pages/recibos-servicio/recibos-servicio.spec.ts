import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecibosServicio } from './recibos-servicio';

describe('RecibosServicio', () => {
  let component: RecibosServicio;
  let fixture: ComponentFixture<RecibosServicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecibosServicio],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecibosServicio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
