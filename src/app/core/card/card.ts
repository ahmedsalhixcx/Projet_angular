import { Component, input, output } from '@angular/core';
import { Conference } from '../../Models/conference';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  conf = input.required<Conference>();
  likerFormatCard = output<Conference>();
  addToFavoritesCard = output<Conference>();
  
}
