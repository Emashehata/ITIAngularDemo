import { Directive,HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appCustomDir]',
   standalone: true
})
export class CustomDir {
  constructor() {}
  @Input('appCustomDir') zoomScale: string = '1.2'; 
  
  // Directly binds the CSS transform property to this variable
  @HostBinding('style.transform') transform!: string;
  @HostBinding('style.transition') transition = 'transform 0.3s ease';

  @HostListener('mouseenter') onMouseEnter() {
    this.transform = `scale(${this.zoomScale})`;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.transform = 'scale(1)';
}
}
