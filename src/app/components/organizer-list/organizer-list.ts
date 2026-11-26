import { Component } from '@angular/core';
import { Organizer, ORGANIZERS } from '../../data/organizers';

@Component({
  selector: 'app-organizer-list',
  imports: [],
  templateUrl: './organizer-list.html',
  styleUrl: './organizer-list.css',
})
export class OrganizerList {
  organizers: Organizer[] = ORGANIZERS;
}