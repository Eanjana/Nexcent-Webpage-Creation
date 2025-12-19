import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnlockSection } from './unlock-section';

describe('UnlockSection', () => {
  let component: UnlockSection;
  let fixture: ComponentFixture<UnlockSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnlockSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnlockSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
