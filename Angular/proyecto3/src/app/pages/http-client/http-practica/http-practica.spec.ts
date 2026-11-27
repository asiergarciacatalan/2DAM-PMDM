import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpPractica } from './http-practica';

describe('HttpPractica', () => {
  let component: HttpPractica;
  let fixture: ComponentFixture<HttpPractica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpPractica],
    }).compileComponents();

    fixture = TestBed.createComponent(HttpPractica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
