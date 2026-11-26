import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ORGANIZERS } from '../../data/organizers';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title: string;
  listConferences: Conference[];
  searchTitle: string;

  constructor() {}

  ngOnInit(): void {
    this.title = 'Home 4DAS9';
    this.listConferences = [
      {
        id: 1,
        title: "Angular Conference",
        description: "Angular Conference Developer",
        address: "ESPRIT-Tunisia",
        nbr_Max: 50,
        nbr_Participation: 48,
        date: "10-12-2026",
        picture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv8Q9Y17iP9yV07pJQIuBtfKqoy5nKcP_GiIamFG9udg&s=10",
        organizers: [ORGANIZERS[0], ORGANIZERS[1]]
      },
      {
        id: 2,
        title: "Angular React",
        description: "Angular Conference Developer",
        address: "ESPRIT-Tunisia",
        nbr_Max: 50,
        nbr_Participation: 50,
        date: "10-11-2026",
        picture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10",
        organizers: []   // vide pour tester « Aucun organisateur »
      },
      {
        id: 3,
        title: "TypeScript Day",
        description: "TypeScript Conference",
        address: "ENIT-Tunisia",
        nbr_Max: 80,
        nbr_Participation: 20,
        date: "15-12-2026",
        picture: "",
        organizers: [ORGANIZERS[2], ORGANIZERS[3], ORGANIZERS[0]]
      }
    ];
  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }
}