import { UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Categorie } from '../../modeles/evenement';

@Component({
  selector: 'app-badge-categorie',
  imports: [UpperCasePipe],
  templateUrl: './badge-categorie.html',
  styleUrl: './badge-categorie.css',
})
export class BadgeCategorie {
  categorie = input.required<Categorie>();
}