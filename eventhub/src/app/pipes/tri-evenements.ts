import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'triEvenements' })
export class TriEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], tri: string): Evenement[] {
    // [...] crée une copie : le tableau reçu n'est pas modifié
    return [...evenements].sort((a, b) => {
      if (tri === 'places') {
        return (b.capacite - b.placesReservees) - (a.capacite - a.placesReservees);
      }
      const ecart = a.date.getTime() - b.date.getTime();
      return tri === 'date-desc' ? -ecart : ecart;
    });
  }
}