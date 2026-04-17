import { Component } from '@angular/core';
import { DashboardComponent } from './features/dashboard/dashboard.component';

@Component({
  standalone: true,
  imports: [DashboardComponent],
  selector: 'app-root',
  /* El componente raiz solo muestra el dashboard */
  template: `<app-dashboard />`,
})
export class App { }
