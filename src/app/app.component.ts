import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GalleryComponent } from "./gallery/gallery.component";
import { Products } from "./components/products/products";
import { ProductsParent } from "./components/products-parent/products-parent";

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, GalleryComponent, Products, ProductsParent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ITIDemo';
}
