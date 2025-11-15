import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Footballcomponent } from './footballcomponent';

describe('Footballcomponent', () => {
  let component: Footballcomponent;
  let fixture: ComponentFixture<Footballcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footballcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Footballcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
