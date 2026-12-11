import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Comp404 } from './comp404';

describe('Comp404', () => {
  let component: Comp404;
  let fixture: ComponentFixture<Comp404>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comp404],
    }).compileComponents();

    fixture = TestBed.createComponent(Comp404);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
