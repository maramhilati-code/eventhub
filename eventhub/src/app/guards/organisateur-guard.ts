import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const organisateurGuard: CanActivateFn = (route, state) => {
  return true;
};

export const organisateurGuard: CanActivateFn = () => {
  const session = inject(Session);
  const router = inject(Router);

  if (session.role() === 'organisateur') {
    return true;
  }
  return router.createUrlTree(['/evenements']);
};