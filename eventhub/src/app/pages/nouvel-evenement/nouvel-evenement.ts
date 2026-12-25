import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css',
})
export class NouvelEvenement {
  private evenements = inject(Evenements);
  private router = inject(Router);

  form = new FormGroup({
    titre: new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]),
    description: new FormControl('', [Validators.required, Validators.minLength(20)]),
    categorie: new FormControl('', [Validators.required]),
    club: new FormControl('', [Validators.required]),
    lieu: new FormControl('', [Validators.required]),
    date: new FormControl('', [Validators.required, dateFuture]),
    capacite: new FormControl(5, [Validators.required, Validators.min(5), Validators.pattern(/^[0-9]+$/)]),
    gratuit: new FormControl(false),
  });

  get titre() { return this.form.controls.titre; }
  get description() { return this.form.controls.description; }
  get categorie() { return this.form.controls.categorie; }
  get club() { return this.form.controls.club; }
  get lieu() { return this.form.controls.lieu; }
  get date() { return this.form.controls.date; }
  get capacite() { return this.form.controls.capacite; }

  publier() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const nouveau = this.evenements.ajouter({
      titre: v.titre ?? '',
      description: v.description ?? '',
      categorie: v.categorie as Categorie,
      club: v.club ?? '',
      lieu: v.lieu ?? '',
      date: new Date(v.date ?? ''),
      capacite: Number(v.capacite),
      gratuit: v.gratuit ?? false,
    });
    this.router.navigateByUrl(`/evenements/${nouveau.id}`);
  }
}