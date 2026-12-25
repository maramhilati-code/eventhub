import { DatePipe } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { Evenement } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  evenements = inject(Evenements);
  reservations = inject(Reservations);

  @Input() id = ''; // reçoit le :id de l'URL

  get evenement(): Evenement | undefined {
    return this.evenements.trouver(Number(this.id));
  }

  // bonus : événements de la même catégorie, pas encore terminés
  get recommandes(): Evenement[] {
    const actuel = this.evenement;
    return this.evenements.liste()
      .filter(e => e.id !== actuel?.id && e.categorie === actuel?.categorie && !this.evenements.estTermine(e))
      .slice(0, 3);
  }
}