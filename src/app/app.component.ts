import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GalleryComponent } from "./gallery/gallery.component";
import { Products } from "./components/products/products";
import { ProductsParent } from "./components/products-parent/products-parent";
import { NavbarComponent } from "./layouts/navbar/navbar.component";

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet , NavbarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ITIDemo';
}
