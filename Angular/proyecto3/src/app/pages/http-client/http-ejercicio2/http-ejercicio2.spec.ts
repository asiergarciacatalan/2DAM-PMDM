import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpEjercicio2 } from './http-ejercicio2';

describe('HttpEjercicio2', () => {
  let component: HttpEjercicio2;
  let fixture: ComponentFixture<HttpEjercicio2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpEjercicio2],
    }).compileComponents();

    fixture = TestBed.createComponent(HttpEjercicio2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
