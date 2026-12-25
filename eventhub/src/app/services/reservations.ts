import { Service } from '@angular/core';
import { Injectable, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Service()
export class Reservations {}

@Injectable({ providedIn: 'root' })
export class Reservations {
  private session = inject(Session);
  private evenements = inject(Evenements);

  private _liste = signal<Reservation[]>([]);
  readonly liste = this._liste.asReadonly();

  // uniquement les réservations de l'utilisateur connecté
  mesReservations(): Reservation[] {
    const email = this.session.utilisateur()?.email;
    return this._liste().filter(r => r.email === email);
  }

  estInscrit(evenementId: number): boolean {
    return this.mesReservations().some(r => r.evenementId === evenementId);
  }

  ajouter(evenementId: number, nbPlaces: number, telephone: string) {
    const nouvelle: Reservation = {
      id: Date.now(),
      evenementId,
      email: this.session.utilisateur()?.email ?? '',
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    };
    this._liste.update(l => [...l, nouvelle]);
    this.evenements.modifierPlaces(evenementId, nbPlaces);
  }

  annuler(id: number) {
    const reservation = this._liste().find(r => r.id === id);
    if (!reservation) {
      return;
    }
    this._liste.update(l => l.filter(r => r.id !== id));
    this.evenements.modifierPlaces(reservation.evenementId, -reservation.nbPlaces);
  }
}