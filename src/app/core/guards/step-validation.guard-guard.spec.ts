import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { stepValidationGuardGuard } from './step-validation.guard-guard';

describe('stepValidationGuardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => stepValidationGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
