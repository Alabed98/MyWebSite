import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-first-view',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './first-view.component.html',
  styleUrl: './first-view.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FirstViewComponent {}
