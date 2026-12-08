import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-impressum',
  standalone: true,
  imports: [RouterLink, IconComponent],
  templateUrl: './impressum.component.html',
  styleUrl: './impressum.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ImpressumComponent implements OnInit {
  private readonly meta = inject(Meta);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });

    this.destroyRef.onDestroy(() => {
      this.meta.removeTag("name='robots'");
    });
  }
}
