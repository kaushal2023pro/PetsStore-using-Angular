import { Component, signal } from '@angular/core';
import { Navbar } from '../components/navbar/navbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UpdatePet } from '../components/update-pet/update-pet';

@Component({
  selector: 'app-root',
  imports: [Navbar, MatSidenavModule, MatButtonModule, RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pets');
}
