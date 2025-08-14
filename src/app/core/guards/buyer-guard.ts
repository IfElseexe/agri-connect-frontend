import { CanActivateFn } from '@angular/router';

export const buyerGuard: CanActivateFn = (route, state) => {
  return true;
};
