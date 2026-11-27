import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { HttpServicio2 } from './http-servicio2';

describe('HttpServicio2', () => {
  let service: HttpServicio2;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(HttpServicio2);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
