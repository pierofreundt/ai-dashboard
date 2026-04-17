import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent, KPI } from '../../shared/components/card/card.component';
import { ChartComponent } from '../../shared/components/chart/chart.component';
import { ChatWidgetComponent } from '../chat-widget/chat-widget.component';

@Component({
  standalone: true,
  /* Aqui declaramos que componentes vamos a usar en el template */
  imports: [CommonModule, CardComponent, ChartComponent, ChatWidgetComponent],
  selector: 'app-dashboard',
  template: `
    <div class="dashboard">

      <!-- HEADER: titulo + indicador en vivo -->
      <header class="dash-header">
        <div class="dash-title">
          <div class="dash-tag">PANEL DE CONTROL</div>
          <h1>Dashboard <span class="dash-accent">Profesional</span></h1>
          <p class="dash-subtitle">Angular 21 + IA en tiempo real</p>
        </div>
        <div class="dash-meta">
          <span class="live-badge">En vivo</span>
          <span class="dash-date">{{ today }}</span>
        </div>
      </header>

      <!-- TARJETAS KPI: iteramos sobre el array de kpis con @for -->
      <section class="kpi-grid">
        @for (kpi of kpis(); track kpi.id) {
          <app-card [data]="kpi" />
        }
      </section>

      <!-- CONTENIDO PRINCIPAL: grafico + chat -->
      <section class="main-content">

        <div class="chart-section">
          <app-chart />

          <!-- ESTADISTICAS CALCULADAS con computed() -->
          <div class="summary-row">
            <div class="summary-stat">
              <span class="summary-label">Total acumulado</span>
              <span class="summary-value">{{ totalAcumulado() | currency:'USD':'symbol':'1.0-0' }}</span>
            </div>
            <div class="summary-stat">
              <span class="summary-label">Promedio mensual</span>
              <span class="summary-value">{{ promedioMensual() | currency:'USD':'symbol':'1.0-0' }}</span>
            </div>
            <div class="summary-stat">
              <span class="summary-label">Mejor mes</span>
              <span class="summary-value accent">Junio $8,400</span>
            </div>
          </div>
        </div>

        <!-- CHAT con IA -->
        <div class="chat-section">
          <app-chat-widget />
        </div>

      </section>

      <footer class="dash-footer">
        <span>Angular 21 + Groq AI</span>
        <span>DMC Workshop — Abril 2026</span>
      </footer>

    </div>
  `,
  styles: [`
    .dashboard {
      min-height: 100vh;
      padding: 2rem 2.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
      max-width: 1440px;
      margin: 0 auto;
    }
    .dash-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .dash-tag {
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.15em;
      color: var(--color-brand);
      margin-bottom: 6px;
      text-transform: uppercase;
    }
    .dash-title h1 {
      font-size: 2rem;
      font-weight: 800;
      letter-spacing: -0.03em;
      margin: 0 0 4px;
      color: #fff;
    }
    .dash-accent { color: var(--color-brand); }
    .dash-subtitle { color: var(--color-text-muted); font-size: 0.82rem; margin: 0; }
    .dash-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
    .live-badge {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: var(--color-green);
      display: flex;
      align-items: center;
      gap: 6px;
      text-transform: uppercase;

      /* El punto verde animado es CSS puro, sin imagenes */
      &::before {
        content: '';
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--color-green);
        box-shadow: 0 0 6px var(--color-green);
        animation: pulse 2s infinite;
      }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; box-shadow: 0 0 6px var(--color-green); }
      50% { opacity: 0.4; box-shadow: 0 0 2px var(--color-green); }
    }
    .dash-date { color: var(--color-text-muted); font-size: 0.75rem; }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
    }
    .main-content {
      display: grid;
      grid-template-columns: 1fr 360px;
      gap: 1.5rem;
      flex: 1;
    }
    .chart-section { display: flex; flex-direction: column; gap: 1rem; }
    .summary-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .summary-stat {
      background: rgba(255,255,255,0.03);
      backdrop-filter: blur(20px);
      border-radius: 12px;
      padding: 1rem 1.25rem;
      border: 1px solid rgba(255,255,255,0.07);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .summary-label {
      color: var(--color-text-muted);
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
    .summary-value {
      color: #fff;
      font-size: 1.1rem;
      font-weight: 700;
      &.accent { color: var(--color-green); }
    }

    /* height fija en el chat para que no empuje el layout al agregar mensajes */
    .chat-section { height: 480px; }

    .dash-footer {
      display: flex;
      justify-content: space-between;
      color: rgba(255,255,255,0.2);
      font-size: 0.72rem;
      padding-top: 1rem;
      border-top: 1px solid rgba(255,255,255,0.05);
    }

    /* RESPONSIVE — se adapta a pantallas pequeñas */
    @media (max-width: 1100px) {
      .kpi-grid { grid-template-columns: repeat(2, 1fr); }
      .main-content { grid-template-columns: 1fr; }
    }
    @media (max-width: 600px) {
      .kpi-grid { grid-template-columns: 1fr; }
      .dashboard { padding: 1rem; }
      .dash-header { flex-direction: column; gap: 0.75rem; }
      .summary-row { grid-template-columns: 1fr; }
    }
  `],
})
export class DashboardComponent {

  /* Fecha de hoy formateada en español */
  today = new Date().toLocaleDateString('es-PE', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  /* signal() — fuente de verdad reactiva.
     Si cambias un valor aqui, las tarjetas se actualizan solos en el HTML */
  kpis = signal<KPI[]>([
    { id: 1, title: 'Usuarios activos', value: 1240, trend: '12% este mes', positive: true, accent: 'rgba(124,111,255,0.4)' },
    { id: 2, title: 'Ventas totales', value: 8400, trend: '5% vs anterior', positive: true, prefix: '$', accent: 'rgba(0,212,168,0.3)' },
    { id: 3, title: 'Tareas completadas', value: 32, trend: '18 pendientes', positive: true, accent: 'rgba(124,111,255,0.3)' },
    { id: 4, title: 'Alertas IA', value: 3, trend: 'Requiere atención', positive: false, accent: 'rgba(255,77,106,0.3)' },
  ]);

  /* Datos del grafico — mismos numeros que usa la IA en su contexto */
  ventas = [3200, 4100, 3800, 5200, 6800, 8400];

  /* computed() — se calcula automaticamente cuando cambia ventas.
     No necesitas llamarlo ni suscribirte, Angular lo hace solo */
  totalAcumulado = computed(() => this.ventas.reduce((a, b) => a + b, 0));
  promedioMensual = computed(() => Math.round(this.totalAcumulado() / this.ventas.length));
}