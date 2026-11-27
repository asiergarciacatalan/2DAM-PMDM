import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpPracticaServicio } from './http-practica';

describe('HttpPracticaServicio', () => {
  let service: HttpPracticaServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    service = TestBed.inject(HttpPracticaServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
