import { afterNextRender, Component, ElementRef, inject } from '@angular/core';
import { prefersReducedMotion } from '../motion/prefers-reduced-motion';

@Component({
  selector: 'app-hero-section',
  templateUrl: './hero-section.html',
})
export class HeroSection {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    afterNextRender(() => {
      const markIn = (): void => {
        for (const node of this.host.querySelectorAll('.motion-hero')) {
          node.classList.add('motion-hero--in');
        }
      };

      if (prefersReducedMotion()) {
        markIn();
        return;
      }

      globalThis.requestAnimationFrame(() => {
        globalThis.requestAnimationFrame(markIn);
      });
    });
  }
}
