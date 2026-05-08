import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
    images: string[] = [
    'img1.png',
    'img2.jpg',
    'img5.jpg',
    'img6.jpg'
  ];

  currentIndex: number = 0;


  get currentImage(): string {
    return this.images[this.currentIndex];
  }

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prev(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  interval: any;

 startAuto(): void {
  if (this.interval) return;

  this.interval = setInterval(() => {
    this.next();
  }, 1000);
}

  stop(): void {
  if (this.interval) {
    clearInterval(this.interval);
    this.interval = null;
  }
}}
