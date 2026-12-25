import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { TriEvenementsPipe } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  evenements = inject(Evenements);

  recherche = '';
  categorie = 'toutes';
  tri = 'date-asc';
  favoris: number[] = [];

  basculerFavori(id: number) {
    this.favoris = this.favoris.includes(id)
      ? this.favoris.filter(f => f !== id)
      : [...this.favoris, id];
  }
}