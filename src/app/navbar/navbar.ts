import { Component, inject } from '@angular/core';
import { AuthService } from '../auth-service';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  private authService = inject(AuthService)
}
