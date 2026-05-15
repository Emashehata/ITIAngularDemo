import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {DarkMode} from '../../shared/directives/dark-mode'
import { AuthService } from '../../core/services/auth/auth.service';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink,DarkMode],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
 authService = inject(AuthService);
  isLoggedIn  = this.authService.isLoggedIn; // signal reference
}
