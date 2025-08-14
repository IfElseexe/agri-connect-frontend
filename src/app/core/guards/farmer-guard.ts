import { CanActivateFn } from '@angular/router';

export const farmerGuard: CanActivateFn = (route, state) => {
  return true;
};
