import { Service } from '@angular/core';
import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Service()
export class Evenements {}

@Injectable({ providedIn: 'root' })
export class Evenements {
  private _liste = signal<Evenement[]>(EVENEMENTS);
  readonly liste = this._liste.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._liste().find(e => e.id === id);
  }

  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): Evenement {
    const id = Math.max(0, ...this._liste().map(e => e.id)) + 1;
    const nouveau: Evenement = { ...donnees, id, placesReservees: 0 };
    this._liste.update(l => [...l, nouveau]);
    return nouveau;
  }

  // nombre positif : réserver ; nombre négatif : libérer
  modifierPlaces(id: number, nombre: number) {
    this._liste.update(l =>
      l.map(e => (e.id === id ? { ...e, placesReservees: e.placesReservees + nombre } : e)),
    );
  }

  placesRestantes(e: Evenement): number {
    return e.capacite - e.placesReservees;
  }

  estTermine(e: Evenement): boolean {
    return e.date.getTime() < Date.now();
  }
}