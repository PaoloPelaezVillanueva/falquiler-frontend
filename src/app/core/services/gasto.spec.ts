import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { GastoService } from './gasto';

describe('GastoService', () => {
  let service: GastoService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(GastoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
