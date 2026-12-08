import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-who-am-i',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './who-am-i.component.html',
  styleUrl: './who-am-i.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WhoAmIComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly startDate = new Date('2026-03-01T00:00:00Z');

  readonly count = signal('');

  ngOnInit(): void {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.updateDisplay(!prefersReducedMotion);

    const intervalMs = prefersReducedMotion ? 60_000 : 1_000;
    const intervalId = setInterval(() => {
      this.updateDisplay(!prefersReducedMotion);
    }, intervalMs);

    this.destroyRef.onDestroy(() => {
      clearInterval(intervalId);
    });
  }

  private updateDisplay(includeSeconds: boolean): void {
    const diffMs = Math.max(0, Date.now() - this.startDate.getTime());
    const totalSeconds = Math.floor(diffMs / 1000);

    const years = Math.floor(totalSeconds / (365 * 24 * 60 * 60));
    const days = Math.floor((totalSeconds % (365 * 24 * 60 * 60)) / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const parts: string[] = [];
    if (years > 0) {
      parts.push(`${years} year${years === 1 ? '' : 's'}`);
    }
    parts.push(`${days} day${days === 1 ? '' : 's'}`);
    parts.push(`${hours} hour${hours === 1 ? '' : 's'}`);

    if (!includeSeconds) {
      const formattedMinutes = `${minutes} minute${minutes === 1 ? '' : 's'}`;
      this.count.set(`${parts.join(', ')} and ${formattedMinutes}`);
      return;
    }

    parts.push(`${minutes} minute${minutes === 1 ? '' : 's'}`);
    const formattedSeconds = `${this.padTwo(seconds)} second${seconds === 1 ? '' : 's'}`;
    this.count.set(`${parts.join(', ')} and ${formattedSeconds}`);
  }

  private padTwo(value: number): string {
    return value < 10 ? `0${value}` : value.toString();
  }
}
