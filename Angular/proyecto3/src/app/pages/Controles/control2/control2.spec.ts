import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Control2 } from './control2';

describe('Control2', () => {
  let component: Control2;
  let fixture: ComponentFixture<Control2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Control2],
    }).compileComponents();

    fixture = TestBed.createComponent(Control2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
