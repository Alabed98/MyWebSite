import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IconComponent, IconName } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';

interface SocialLink {
  name: string;
  href: string;
  icon: IconName;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IconComponent, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {
  private readonly destroyRef = inject(DestroyRef);
  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;

  readonly email = 'abdulrahman.alabed98@gmail.com';
  readonly currentYear = new Date().getFullYear();
  readonly copied = signal(false);
  readonly copyAnnouncement = signal('');

  readonly socialLinks: readonly SocialLink[] = [
    {
      name: 'GitHub',
      href: 'https://github.com/Alabed98',
      icon: 'github'
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abdulrahman-alabed-044622300/',
      icon: 'linkedin'
    },
    {
      name: 'XING',
      href: 'https://www.xing.com/profile/Abdulrahman_Alabed',
      icon: 'xing'
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/abdulrahman__alabed',
      icon: 'instagram'
    }
  ];

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
    });
  }

  scrollToTop(): void {
    if (typeof window === 'undefined') {
      return;
    }
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }

  async copyEmail(): Promise<void> {
    let success = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(this.email);
        success = true;
      } catch {
        success = this.fallbackCopy(this.email);
      }
    } else {
      success = this.fallbackCopy(this.email);
    }

    if (success) {
      this.copied.set(true);
      this.copyAnnouncement.set('Email address copied to clipboard.');

      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
      this.copyResetTimer = setTimeout(() => {
        this.copied.set(false);
        this.copyAnnouncement.set('');
      }, 2500);
    } else {
      this.copyAnnouncement.set('Could not copy email address automatically.');
    }
  }

  private fallbackCopy(text: string): boolean {
    if (typeof document === 'undefined') {
      return false;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.className = 'sr-only';
    document.body.appendChild(textarea);

    let copied = false;
    try {
      textarea.select();
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      document.body.removeChild(textarea);
    }

    return copied;
  }
}
