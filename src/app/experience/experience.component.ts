import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';

interface ExperienceItem {
  id: string;
  start: string;
  end: string;
  isCurrent: boolean;
  role: string;
  organization: string;
  highlights: readonly string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {
  readonly experiences: readonly ExperienceItem[] = [
    {
      id: 'hype',
      start: '03/2026',
      end: 'Present',
      isCurrent: true,
      role: 'Software Implementation Specialist',
      organization: 'HYPE Softwaretechnik GmbH',
      highlights: [
        'Configuration of new software solutions tailored to client workflows',
        'Ongoing support for existing clients and their evolving requirements',
        'Implementation of new customer requirements through structured system configuration',
        'Requirements clarification and close coordination with clients during rollout and ongoing operation'
      ]
    },
    {
      id: 'twinte',
      start: '03/2022',
      end: '06/2026',
      isCurrent: false,
      role: 'Working Student',
      organization: 'Twinte',
      highlights: [
        'Development and customization of responsive email templates',
        'Website programming and ongoing maintenance of web content'
      ]
    },
    {
      id: 'adiutabyte-thesis',
      start: '10/2024',
      end: '07/2025',
      isCurrent: false,
      role: 'Working Student',
      organization: 'adiutaByte GmbH',
      highlights: [
        'Extended adiutaPortal and adiutaService with new features using PHP/Laravel (backend) and Angular (frontend).',
        'Bachelor Thesis: Analysis, evaluation, and comparison of automated frontend testing frameworks for quality assurance at adiutaByte.'
        
      ]
    },
    {
      id: 'mhplus',
      start: '08/2018',
      end: '07/2019',
      isCurrent: false,
      role: 'One-Year Internship',
      organization: 'mhplus Betriebskrankenkasse, Bonn',
      highlights: []
    }
  ];
}
