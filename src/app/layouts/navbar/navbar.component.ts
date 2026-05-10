import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {DarkMode} from '../../shared/directives/dark-mode'
@Component({
  selector: 'app-navbar',
  imports: [RouterLink,DarkMode],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

}
