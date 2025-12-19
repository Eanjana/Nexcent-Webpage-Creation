import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunityUpdatesSection } from './community-updates-section';

describe('CommunityUpdatesSection', () => {
  let component: CommunityUpdatesSection;
  let fixture: ComponentFixture<CommunityUpdatesSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunityUpdatesSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunityUpdatesSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
