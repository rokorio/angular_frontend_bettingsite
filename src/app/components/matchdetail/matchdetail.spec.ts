import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Matchdetail } from './matchdetail';

describe('Matchdetail', () => {
  let component: Matchdetail;
  let fixture: ComponentFixture<Matchdetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Matchdetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Matchdetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
