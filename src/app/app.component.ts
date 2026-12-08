import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { ContactComponent } from './contact/contact.component';
import { HeaderComponent } from './header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, ContactComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements AfterViewInit {
  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly title = 'Abdulrahman Alabed';
  readonly activeSection = signal<string>('top');

  private readonly observedIds = ['top', 'about', 'experience', 'tools', 'projects', 'contact'];
  private sectionObserver: IntersectionObserver | null = null;
  private isHomeRoute = true;

  skipToMain(event: Event): void {
    event.preventDefault();
    const main = this.hostRef.nativeElement.querySelector<HTMLElement>('#main-content');
    if (main) {
      main.focus();
      main.scrollIntoView({ block: 'start' });
    }
  }

  ngAfterViewInit(): void {
    const onScroll = (): void => {
      if (!this.isHomeRoute || typeof window === 'undefined' || typeof document === 'undefined') {
        return;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        this.activeSection.set('contact');
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const navSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.syncSectionObserver(event.urlAfterRedirects);
      });

    this.syncSectionObserver(this.router.url);

    this.destroyRef.onDestroy(() => {
      navSub.unsubscribe();
      this.disconnectObserver();
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', onScroll);
      }
    });
  }

  private syncSectionObserver(url: string): void {
    const path = url.split('#')[0].split('?')[0];
    this.isHomeRoute = path === '' || path === '/';

    this.disconnectObserver();

    if (!this.isHomeRoute) {
      this.activeSection.set('');
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    // Defer one microtask so router-outlet has rendered HomeComponent sections
    queueMicrotask(() => {
      if (!this.isHomeRoute) {
        return;
      }

      const host = this.hostRef.nativeElement;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target.id) {
              this.activeSection.set(entry.target.id);
            }
          }
        },
        {
          rootMargin: '-20% 0px -40% 0px',
          threshold: 0
        }
      );

      for (const id of this.observedIds) {
        const el = host.querySelector(`#${id}`);
        if (el) {
          observer.observe(el);
        }
      }

      this.sectionObserver = observer;
    });
  }

  private disconnectObserver(): void {
    if (this.sectionObserver) {
      this.sectionObserver.disconnect();
      this.sectionObserver = null;
    }
  }
}
