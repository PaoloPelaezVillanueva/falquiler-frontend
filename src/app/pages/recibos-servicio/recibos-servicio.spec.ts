import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecibosServicio } from './recibos-servicio';

describe('RecibosServicio', () => {
  let component: RecibosServicio;
  let fixture: ComponentFixture<RecibosServicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecibosServicio]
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
