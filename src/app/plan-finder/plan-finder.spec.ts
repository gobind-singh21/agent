import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanFinder } from './plan-finder';

describe('PlanFinder', () => {
  let component: PlanFinder;
  let fixture: ComponentFixture<PlanFinder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanFinder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlanFinder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
