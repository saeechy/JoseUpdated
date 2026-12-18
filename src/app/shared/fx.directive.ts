import { AfterViewInit, Directive, ElementRef, NgZone, OnDestroy } from '@angular/core';

/**
 * Shared motion layer. Put `appFx` on a wrapper element and it will:
 *  - fade/slide every `.reveal` descendant in as it scrolls into view
 *  - give every `.spot` descendant a cursor-following glow
 *  - give every `.spot.tilt` descendant a subtle 3D tilt (mouse only)
 */
@Directive({
  selector: '[appFx]',
  standalone: true
})
export class FxDirective implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;
  private cleanups: Array<() => void> = [];
  private frame = 0;

  constructor(private host: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngAfterViewInit() {
    // Purely visual, so keep it out of Angular's change detection
    this.zone.runOutsideAngular(() => {
      this.frame = requestAnimationFrame(() => {
        this.setupReveal();
        this.setupPointerEffects();
      });
    });
  }

  private setupReveal() {
    const root = this.host.nativeElement;
    if (!('IntersectionObserver' in window)) {
      return; // content simply stays visible
    }
    root.classList.add('fx-ready');

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    root.querySelectorAll('.reveal').forEach((el) => this.observer!.observe(el));
  }

  private setupPointerEffects() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.host.nativeElement.querySelectorAll<HTMLElement>('.spot').forEach((el) => {
      const tilt = el.classList.contains('tilt') && !reduce;

      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        if (tilt) {
          el.style.setProperty('--ry', `${((x / r.width - 0.5) * 7).toFixed(2)}deg`);
          el.style.setProperty('--rx', `${(-(y / r.height - 0.5) * 7).toFixed(2)}deg`);
        }
      };
      const leave = () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      };

      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      this.cleanups.push(() => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      });
    });
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.frame);
    this.observer?.disconnect();
    this.cleanups.forEach((fn) => fn());
  }
}
