import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-tools',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './tools.component.html',
  styleUrl: './tools.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ToolsComponent {}
