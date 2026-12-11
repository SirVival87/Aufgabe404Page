import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeIncluded } from './home-included';

describe('HomeIncluded', () => {
  let component: HomeIncluded;
  let fixture: ComponentFixture<HomeIncluded>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeIncluded],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeIncluded);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
