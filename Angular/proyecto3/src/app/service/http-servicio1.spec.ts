import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { HttpServicio1 } from './http-servicio1';

describe('HttpServicio1', () => {
  let service: HttpServicio1;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(HttpServicio1);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
