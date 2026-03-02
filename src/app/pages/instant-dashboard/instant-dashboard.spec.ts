import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstantDashboard } from './instant-dashboard';

describe('InstantDashboard', () => {
  let component: InstantDashboard;
  let fixture: ComponentFixture<InstantDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstantDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InstantDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
