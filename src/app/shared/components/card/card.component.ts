import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

/* -----------------------------------------------
   INTERFAZ — Define la forma de los datos
   Piensa en esto como un contrato: cualquier
   objeto que usemos como KPI debe tener estos campos
----------------------------------------------- */
export interface KPI {
    id: number;
    title: string;
    value: number | string;
    trend: string;
    positive: boolean;
    prefix?: string;   // el ? significa que es opcional
    accent?: string;   // color de glow en hover
}

@Component({
    standalone: true,
    imports: [CommonModule],
    selector: 'app-card',
    template: `
    <div class="kpi-card" [style.--accent]="data().accent ?? 'rgba(124,111,255,0.5)'">

      <p class="kpi-title">{{ data().title }}</p>

      <h2 class="kpi-value">
        @if (data().prefix) {
          <span class="kpi-prefix">{{ data().prefix }}</span>
        }
        {{ data().value | number }}
      </h2>

      <span class="kpi-trend"
        [class.positive]="data().positive"
        [class.negative]="!data().positive">
        {{ data().positive ? '+' : '-' }} {{ data().trend }}
      </span>

      <!-- Este div crea el efecto glow al hacer hover -->
      <div class="kpi-glow"></div>

    </div>
  `,
    styles: [`
    .kpi-card {
      position: relative;
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 16px;
      padding: 1.5rem;
      border: 1px solid rgba(255, 255, 255, 0.07);
      overflow: hidden;
      transition: transform 0.25s ease, border-color 0.25s ease;
      cursor: default;

      &:hover {
        transform: translateY(-5px);
        border-color: rgba(124, 111, 255, 0.3);
        .kpi-glow { opacity: 1; }
      }
    }
    .kpi-glow {
      position: absolute;
      bottom: -40px;
      left: 50%;
      transform: translateX(-50%);
      width: 80%;
      height: 60px;
      background: var(--accent);
      filter: blur(30px);
      border-radius: 50%;
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
    }
    .kpi-title {
      color: var(--color-text-muted);
      font-size: 0.75rem;
      margin: 0 0 12px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      font-weight: 500;
    }
    .kpi-value {
      color: #fff;
      font-size: 2rem;
      font-weight: 700;
      margin: 0 0 8px;
      letter-spacing: -0.02em;
    }
    .kpi-prefix {
      font-size: 1.2rem;
      color: var(--color-text-muted);
      font-weight: 400;
    }
    .kpi-trend {
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      &.positive { color: var(--color-green); }
      &.negative { color: var(--color-red); }
    }
  `],
})
export class CardComponent {
    /* input() es la forma moderna de Angular 21 de recibir datos del componente padre.
       Reemplaza al viejo @Input() decorator. Es una Signal automaticamente. */
    data = input.required<KPI>();
}