import { Component, DestroyRef, ElementRef, HostListener, OnInit, QueryList, ViewChildren, inject } from '@angular/core';

@Component({
  selector: 'app-who-am-i',
  imports: [],
  templateUrl: './who-am-i.component.html',
  styleUrl: './who-am-i.component.css'
})
export class WhoAmIComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly startDate = new Date('2026-03-01T00:00:00Z');

  @ViewChildren('highlightText') texts!: QueryList<ElementRef<HTMLElement>>;

  count = '';

  ngOnInit(): void {
    this.updateDisplay();

    const intervalId = setInterval(() => {
      this.updateDisplay();
    }, 1000);

    this.destroyRef.onDestroy(() => {
      clearInterval(intervalId);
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

  private updateDisplay(): void {
    const diffMs = Math.max(0, Date.now() - this.startDate.getTime());
    const totalSeconds = Math.floor(diffMs / 1000);

    const year = Math.floor(totalSeconds / (365 * 24 * 60 * 60));
    const days = Math.floor((totalSeconds % (365 * 24 * 60 * 60)) / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const parts: string[] = [];
    if (year > 0) {
      parts.push(`${year} year${year === 1 ? '' : 's'}`);
    }
    parts.push(`${days} day${days === 1 ? '' : 's'}`);
    parts.push(`${hours} hour${hours === 1 ? '' : 's'}`);
    parts.push(`${minutes} minute${minutes === 1 ? '' : 's'}`);

    const formattedSeconds = `${this.padTwo(seconds)} second${seconds === 1 ? '' : 's'}`;
    this.count = `${parts.join(', ')} and ${formattedSeconds}`;
  }

  private padTwo(value: number): string {
    return value < 10 ? `0${value}` : value.toString();
  }
}
