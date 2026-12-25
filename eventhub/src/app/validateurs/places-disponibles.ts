import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponibles(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    return Number(control.value) <= restantes ? null : { placesDisponibles: { restantes } };
  };
}