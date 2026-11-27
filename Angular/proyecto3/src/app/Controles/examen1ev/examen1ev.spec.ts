import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Examen1ev } from './examen1ev';

describe('Examen1ev', () => {
  let component: Examen1ev;
  let fixture: ComponentFixture<Examen1ev>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Examen1ev],
    }).compileComponents();

    fixture = TestBed.createComponent(Examen1ev);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
