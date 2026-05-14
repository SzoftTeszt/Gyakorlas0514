import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { ChefsList } from './chefs-list/chefs-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,ChefsList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Gyakorlas');
}
