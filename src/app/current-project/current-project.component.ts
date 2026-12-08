import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  signal,
  viewChildren
} from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';

interface ProjectSlide {
  src: string;
  alt: string;
}

interface PortfolioProject {
  id: string;
  indexLabel: string;
  metaLabel: string;
  shortCategory: string;
  isCurrent: boolean;
  title: string;
  description: string;
  techStack: readonly string[];
  mediaStyle: 'studio-render' | 'desktop-cutout';
  slides: readonly ProjectSlide[];
}

@Component({
  selector: 'app-current-project',
  standalone: true,
  imports: [NgTemplateOutlet, IconComponent, RevealDirective],
  templateUrl: './current-project.component.html',
  styleUrl: './current-project.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CurrentProjectComponent {
  readonly featuredProject: PortfolioProject = {
    id: 'fussballradar',
    indexLabel: '01',
    metaLabel: '01 · Current Personal Project',
    shortCategory: 'Native Android App',
    isCurrent: true,
    title: 'FußballRadar',
    description:
      "A personal native Android app built in my free time with Kotlin, Jetpack Compose, Material Design 3, and an offline-first Room architecture, developed using an AI-assisted multi-agent workflow. FußballRadar centers on a fan's favorite football club — combining curated club news, Gemini AI summaries with ML Kit translation, coach press-conference takeaways, an injury and suspension tracker, and the match schedule, all cleanly separated from broader league coverage.",
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Material Design 3',
      'Room (Offline-First)',
      'Gemini AI',
      'ML Kit',
      'Multi-Agent Workflow'
    ],
    mediaStyle: 'studio-render',
    slides: [
      {
        src: '/public/fussballradar-1.jpg',
        alt: "FußballRadar Android app home dashboard displaying the favorite football club's upcoming match, club overview, and latest headlines"
      },
      {
        src: '/public/fussballradar-2.jpg',
        alt: 'FußballRadar news screen separating favorite club articles from broader league news, featuring an AI-generated summary and translation'
      },
      {
        src: '/public/fussballradar-3.jpg',
        alt: "FußballRadar squad status view showing the injury and suspension tracker alongside key takeaways from the coach's press conference"
      }
    ]
  };

  readonly pastProjects: readonly PortfolioProject[] = [
    {
      id: 'abo-killer',
      indexLabel: '02',
      metaLabel: '02 · Personal Project',
      shortCategory: 'Offline Android App',
      isCurrent: false,
      title: 'Abo-Killer',
      description:
        'A personal, privacy-first, 100% offline Android subscription and contract manager developed with an AI-assisted multi-agent workflow and zero cloud backend or tracking, keeping sensitive financial data strictly on-device. It tracks monthly and yearly EUR costs across categories, calculates cancellation deadlines with reboot-safe local reminders (30, 14, and 3 days ahead), and offers optional biometric lock, CSV/JSON backup export, and verified in-app updates via GitHub Releases.',
      techStack: [
        'Android',
        'Offline-First / Room',
        'AI Multi-Agent Workflow',
        'Local Notifications',
        'Biometric Security',
        'CSV / JSON Export',
        'GitHub Releases Updater'
      ],
      mediaStyle: 'studio-render',
      slides: [
        {
          src: '/public/abokiller-1.jpg',
          alt: 'Abo-Killer Android app cost overview dashboard displaying monthly and yearly EUR totals, urgent upcoming cancellation deadlines, and a spending breakdown by category'
        },
        {
          src: '/public/abokiller-2.jpg',
          alt: 'Abo-Killer subscriptions list screen showing filterable contracts with recurring EUR costs and color-coded cancellation deadline status badges'
        }
      ]
    },
    {
      id: 'vorratsheld',
      indexLabel: '03',
      metaLabel: '03 · Personal Project',
      shortCategory: 'Household & Sync App',
      isCurrent: false,
      title: 'VorratsHeld',
      description:
        'A personal collaborative Android app for shared household recipes, weekly meal planning, and smart shopping lists, built with an AI-assisted workflow on real-time Firebase Auth and Firestore sync mirrored offline in Room. It auto-generates store-grouped shopping lists with unit conversion (g/kg, ml/l), connects households via one-time invite codes and Firestore security rules, supports German and full RTL Arabic layouts, and includes a signed GitHub Releases in-app updater.',
      techStack: [
        'Android',
        'Firebase / Firestore',
        'Offline-First / Room',
        'AI-Assisted Development',
        'Real-Time Sync',
        'i18n & RTL (DE / AR)',
        'GitHub Releases Updater'
      ],
      mediaStyle: 'studio-render',
      slides: [
        {
          src: '/public/vorratsheld-1.jpg',
          alt: 'VorratsHeld Android app shared recipe collection showing filterable household recipes with cooking times, portion counts, and favorite markers'
        },
        {
          src: '/public/vorratsheld-2.jpg',
          alt: 'VorratsHeld weekly meal plan view organizing planned household meals by day with adjustable portion counts and shopping list sync'
        },
        {
          src: '/public/vorratsheld-3.jpg',
          alt: 'VorratsHeld smart shopping list displaying automatically calculated ingredients grouped by preferred supermarket stores with live household sync'
        }
      ]
    },
    {
      id: 'email-checker',
      indexLabel: '04',
      metaLabel: '04 · Working Student Project',
      shortCategory: 'Angular QA Web App',
      isCurrent: false,
      title: 'Email Checker',
      description:
        'An Angular web application built during my time as a working student to streamline daily email production. It validates email template quality via ZIP/HTML file upload or direct code paste, flags common formatting and asset issues, detects template types, and provides reusable MJML code snippets for consistent and efficient workflows.',
      techStack: ['Angular', 'TypeScript', 'HTML / MJML', 'Quality Assurance'],
      mediaStyle: 'desktop-cutout',
      slides: [
        {
          src: '/public/email-checker-1.png',
          alt: 'Email Checker Angular web app showing side-by-side MJML code editors, a file upload button, and an automated list of template validation errors and notes'
        },
        {
          src: '/public/email-checker-2.png',
          alt: 'Email Checker Check Type view displaying a confirmation modal identifying the uploaded HTML file as an Investor email template'
        },
        {
          src: '/public/email-checker-3.png',
          alt: 'Email Checker Code Snippets view showing a categorized list of email templates alongside a copyable MJML code block'
        }
      ]
    }
  ];

  readonly activePastId = signal<string>(this.pastProjects[0].id);

  readonly activePastProject = computed<PortfolioProject>(() => {
    const id = this.activePastId();
    return this.pastProjects.find((p) => p.id === id) ?? this.pastProjects[0];
  });

  readonly activeSlides = signal<Record<string, number>>({
    fussballradar: 0,
    'abo-killer': 0,
    vorratsheld: 0,
    'email-checker': 0
  });

  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('pastTabBtn');
  private readonly swipeStart = new Map<string, { x: number; y: number }>();

  selectPastProject(projectId: string): void {
    this.activePastId.set(projectId);
  }

  onTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    const total = this.pastProjects.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const targetProject = this.pastProjects[nextIndex];
    this.selectPastProject(targetProject.id);
    this.tabButtons()[nextIndex]?.nativeElement.focus();
  }

  getActiveIndex(projectId: string): number {
    return this.activeSlides()[projectId] ?? 0;
  }

  formatSlideNumber(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
  }

  prevSlide(project: PortfolioProject): void {
    const current = this.getActiveIndex(project.id);
    const nextIndex = (current - 1 + project.slides.length) % project.slides.length;
    this.setSlide(project.id, nextIndex);
  }

  nextSlide(project: PortfolioProject): void {
    const current = this.getActiveIndex(project.id);
    const nextIndex = (current + 1) % project.slides.length;
    this.setSlide(project.id, nextIndex);
  }

  goToSlide(projectId: string, slideIndex: number): void {
    this.setSlide(projectId, slideIndex);
  }

  onCarouselKeydown(event: KeyboardEvent, project: PortfolioProject): void {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prevSlide(project);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextSlide(project);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.goToSlide(project.id, 0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.goToSlide(project.id, project.slides.length - 1);
    }
  }

  onPointerDown(event: PointerEvent, projectId: string): void {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    this.swipeStart.set(projectId, { x: event.clientX, y: event.clientY });
  }

  onPointerUp(event: PointerEvent, project: PortfolioProject): void {
    const start = this.swipeStart.get(project.id);
    this.swipeStart.delete(project.id);
    if (!start) {
      return;
    }

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;

    if (Math.abs(deltaX) >= 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        this.nextSlide(project);
      } else {
        this.prevSlide(project);
      }
    }
  }

  onPointerCancel(projectId: string): void {
    this.swipeStart.delete(projectId);
  }

  private setSlide(projectId: string, slideIndex: number): void {
    this.activeSlides.update((state) => ({
      ...state,
      [projectId]: slideIndex
    }));
  }
}
