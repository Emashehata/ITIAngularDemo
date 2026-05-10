import {
  Directive,
  HostBinding,
  HostListener,
  Inject,
  PLATFORM_ID,
  Renderer2
} from '@angular/core';

import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

@Directive({
  selector: '[appDarkMode]',
  standalone: true
})
export class DarkMode {

  private isDark = false;

  private isBrowser: boolean;

  @HostBinding('class.dark-active')
  darkClass = false;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: Object,
    private renderer: Renderer2
  ) {

    this.isBrowser = isPlatformBrowser(this.platformId);

    this.initializeTheme();
  }

  @HostListener('click')
  onClick() {

    if (!this.isBrowser) return;

    this.isDark = !this.isDark;

    this.updateTheme();
  }

  private initializeTheme() {

    if (!this.isBrowser) return;

    const savedTheme = localStorage.getItem('theme');

    this.isDark = savedTheme === 'dark';

    this.updateTheme();
  }

  private updateTheme() {

    if (!this.isBrowser) return;

    const htmlElement = this.document.documentElement;

    this.darkClass = this.isDark;

    if (this.isDark) {

      this.renderer.addClass(htmlElement, 'dark');

      localStorage.setItem('theme', 'dark');

    } else {

      this.renderer.removeClass(htmlElement, 'dark');

      localStorage.setItem('theme', 'light');
    }
  }
}
