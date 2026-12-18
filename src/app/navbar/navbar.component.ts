import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostListener, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  isOpen = false;
  active = 'home';

  private spy?: IntersectionObserver;

  constructor(private host: ElementRef<HTMLElement>, private cdr: ChangeDetectorRef) {}

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }

  closeMenu() {
    this.isOpen = false;
  }

  // Highlight the link of the section currently in the middle of the screen
  ngAfterViewInit() {
    if (!('IntersectionObserver' in window)) return;

    this.spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && this.active !== e.target.id) {
            this.active = e.target.id;
            this.cdr.detectChanges();
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    ['home', 'about-me', 'projects', 'contact-me'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) this.spy!.observe(el);
    });
  }

  ngOnDestroy() {
    this.spy?.disconnect();
  }

  // Close when tapping anywhere outside the navbar
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    if (this.isOpen && !this.host.nativeElement.contains(event.target as Node)) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeMenu();
  }

  // Reset when the screen grows to the desktop layout
  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth >= 992) {
      this.closeMenu();
    }
  }
}
