import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormNavigation } from './form-navigation';

describe('FormNavigation', () => {
  let component: FormNavigation;
  let fixture: ComponentFixture<FormNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormNavigation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormNavigation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
