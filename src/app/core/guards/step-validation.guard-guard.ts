import { CanActivateFn } from '@angular/router';

export const stepValidationGuardGuard: CanActivateFn = (route, state) => {
  return true;
};
