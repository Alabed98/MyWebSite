import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CurrentProjectComponent } from '../current-project/current-project.component';
import { ExperienceComponent } from '../experience/experience.component';
import { FirstViewComponent } from '../first-view/first-view.component';
import { ToolsComponent } from '../tools/tools.component';
import { WhoAmIComponent } from '../who-am-i/who-am-i.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    FirstViewComponent,
    WhoAmIComponent,
    ExperienceComponent,
    ToolsComponent,
    CurrentProjectComponent
  ],
  template: `
    <app-first-view id="top" />
    <app-who-am-i id="about" />
    <app-experience id="experience" />
    <app-tools id="tools" />
    <app-current-project id="projects" />
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {}
