import { Component, Input, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  private session = inject(Session);
  evenements = inject(Evenements);
  reservations = inject(Reservations);

  @Input() id = '';
  confirmation = '';

  form = new FormGroup({
    nom: new FormControl('', [Validators.required, nomComplet]),
    telephone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]),
    nbPlaces: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(4)]),
    reglement: new FormControl(false, [Validators.requiredTrue]),
  });

  get nom() { return this.form.controls.nom; }
  get telephone() { return this.form.controls.telephone; }
  get nbPlaces() { return this.form.controls.nbPlaces; }
  get reglement() { return this.form.controls.reglement; }

  get evenement(): Evenement | undefined {
    return this.evenements.trouver(Number(this.id));
  }

  ngOnInit() {
    this.form.patchValue({ nom: this.session.utilisateur()?.nom ?? '' });
    const e = this.evenement;
    if (e) {
      this.nbPlaces.addValidators(placesDisponibles(this.evenements.placesRestantes(e)));
      this.nbPlaces.updateValueAndValidity();
    }
  }

  envoyer() {
    const e = this.evenement;
    if (this.form.invalid || !e) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.reservations.ajouter(e.id, Number(v.nbPlaces), v.telephone ?? '');
    this.confirmation = `Merci ${v.nom} ! Votre réservation pour « ${e.titre} » est enregistrée.`;
    this.form.reset();
  }
}