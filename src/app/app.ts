import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Room } from "./pages/room/room";
import { Layout } from "./pages/layout/layout";

@Component({
  selector: 'app-root',
  imports: [Layout],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hotel-manager-frontend');
}
