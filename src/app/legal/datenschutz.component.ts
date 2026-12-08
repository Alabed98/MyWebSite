import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-datenschutz',
  standalone: true,
  imports: [RouterLink, IconComponent],
  templateUrl: './datenschutz.component.html',
  styleUrl: './datenschutz.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DatenschutzComponent implements OnInit {
  private readonly meta = inject(Meta);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });

    this.destroyRef.onDestroy(() => {
      this.meta.removeTag("name='robots'");
    });
  }
}
