import { AfterViewInit, Component, DestroyRef, ElementRef, inject } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-tools',
  imports: [],
  templateUrl: './tools.component.html',
  styleUrl: './tools.component.css'
})
export class ToolsComponent implements AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly hostRef = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.logo').forEach((logo, index) => {
        gsap.fromTo(
          logo,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            delay: (index % 4) * 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: logo,
              start: 'top 95%',
              once: true
            }
          }
        );
      });
    }, this.hostRef.nativeElement);

    this.destroyRef.onDestroy(() => {
      ctx.revert();
    });
  }
}
