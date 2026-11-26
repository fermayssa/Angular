import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './pages/home/home';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';
import { OrganizerList } from './components/organizer-list/organizer-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Header, Footer, OrganizerList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}