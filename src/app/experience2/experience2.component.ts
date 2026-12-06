import { AfterViewInit, Component, DestroyRef, ElementRef, HostListener, QueryList, ViewChild, ViewChildren, inject } from '@angular/core';
import Typed from 'typed.js';

@Component({
  selector: 'app-experience2',
  imports: [],
  templateUrl: './experience2.component.html',
  styleUrl: './experience2.component.css'
})
export class Experience2Component implements AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);
  private typed?: Typed;

  @ViewChildren('highlightText') texts!: QueryList<ElementRef<HTMLElement>>;
  @ViewChild('e') typedElement!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.typed = new Typed(this.typedElement.nativeElement, {
            strings: ['Past and Current Experience'],
            typeSpeed: 30
          });
          observer.unobserve(entry.target);
        }
      });
    });

    observer.observe(this.typedElement.nativeElement);

    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      this.typed?.destroy();
    });
  }

  @HostListener('window:scroll')
  updateHighlight(): void {
    this.texts.forEach((item) => {
      const element = item.nativeElement;
      const rect = element.getBoundingClientRect();

      const midScreen = window.innerHeight / 2;
      const isInBand = rect.top > midScreen && rect.top < midScreen + 130;
      element.style.filter = isInBand ? 'brightness(1)' : 'brightness(0.5)';
    });
  }
}
