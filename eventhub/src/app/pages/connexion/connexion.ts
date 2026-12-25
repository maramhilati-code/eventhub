import { Component, Input, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private session = inject(Session);
  private router = inject(Router);

  @Input() retour = ''; // reçoit ?retour=... (écrit par le guard)
  erreur = '';

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    motDePasse: new FormControl('', [Validators.required]),
  });

  get email() { return this.form.controls.email; }
  get motDePasse() { return this.form.controls.motDePasse; }

  envoyer() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    if (this.session.connecter(v.email ?? '', v.motDePasse ?? '')) {
      this.router.navigateByUrl(this.retour || '/evenements');
    } else {
      this.erreur = 'Identifiants incorrects.';
    }
  }
}