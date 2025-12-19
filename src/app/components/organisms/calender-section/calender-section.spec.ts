import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalenderSection } from './calender-section';

describe('CalenderSection', () => {
  let component: CalenderSection;
  let fixture: ComponentFixture<CalenderSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalenderSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalenderSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
