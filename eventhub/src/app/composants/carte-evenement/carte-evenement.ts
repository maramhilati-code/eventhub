import { DatePipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, RouterLink, BadgeCategorie],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  private evenements = inject(Evenements);

  evenement = input.required<Evenement>();
  favori = input(false);
  basculerFavori = output<number>();

  termine(): boolean {
    return this.evenements.estTermine(this.evenement());
  }
}