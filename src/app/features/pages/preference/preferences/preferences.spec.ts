import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prefernces } from './preferences';

describe('Prefernces', () => {
  let component: Prefernces;
  let fixture: ComponentFixture<Prefernces>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prefernces]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Prefernces);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
