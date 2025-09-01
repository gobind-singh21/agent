import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopSellingPlans } from './top-selling-plans';

describe('TopSellingPlans', () => {
  let component: TopSellingPlans;
  let fixture: ComponentFixture<TopSellingPlans>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopSellingPlans]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopSellingPlans);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
