import { Service } from '@angular/core';
import { Injectable, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Service()
export class Session {}
const COMPTES = [
  { email: 'etudiant@iset.tn', motDePasse: 'etudiant123', nom: 'Étudiant Démo', role: 'etudiant' as const },
  { email: 'club@iset.tn', motDePasse: 'club123', nom: 'Club Informatique', role: 'organisateur' as const },
];

@Injectable({ providedIn: 'root' })
export class Session {
  private _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();

  connecter(email: string, motDePasse: string): boolean {
    const compte = COMPTES.find(c => c.email === email && c.motDePasse === motDePasse);
    if (!compte) {
      return false;
    }
    this._utilisateur.set({ email: compte.email, nom: compte.nom, role: compte.role });
    return true;
  }

  deconnecter() {
    this._utilisateur.set(null);
  }

  connecte(): boolean {
    return this._utilisateur() !== null;
  }

  role(): string {
    return this._utilisateur()?.role ?? '';
  }
}