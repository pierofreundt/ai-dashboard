import { Component, AfterViewInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { Chart, registerables } from 'chart.js';

/* Registra todos los tipos de graficos de Chart.js */
Chart.register(...registerables);

@Component({
    standalone: true,
    selector: 'app-chart',
    template: `
    <div class="chart-wrapper">
      <div class="chart-header">
        <h3>Ventas mensuales 2026</h3>
        <span class="chart-badge">En tiempo real</span>
      </div>
      <!-- #chartCanvas es una referencia al elemento canvas que usaremos en TypeScript -->
      <canvas #chartCanvas></canvas>
    </div>
  `,
    styles: [`
    .chart-wrapper {
      background: rgba(255,255,255,0.03);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 16px;
      padding: 1.5rem;
      border: 1px solid rgba(255, 255, 255, 0.07);
      height: 100%;
    }
    .chart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      h3 { color: white; font-size: 0.95rem; font-weight: 600; margin: 0; }
    }
    .chart-badge {
      background: rgba(0, 212, 168, 0.1);
      color: #00D4A8;
      border: 1px solid rgba(0, 212, 168, 0.25);
      border-radius: 20px;
      padding: 2px 10px;
      font-size: 0.72rem;
      font-weight: 600;
    }
    canvas { max-height: 250px; }
  `],
})
export class ChartComponent implements AfterViewInit, OnDestroy {

    /* @ViewChild nos da acceso directo al elemento canvas del HTML */
    @ViewChild('chartCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

    private chart?: Chart;

    /* ngAfterViewInit se ejecuta cuando el HTML ya existe en el DOM.
       Es el momento correcto para inicializar Chart.js */
    ngAfterViewInit(): void {
        this.chart = new Chart(this.canvasRef.nativeElement, {
            type: 'line',
            data: {
                labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'Ventas ($)',
                        data: [3200, 4100, 3800, 5200, 6800, 8400],
                        borderColor: '#7C6FFF',
                        backgroundColor: 'rgba(124, 111, 255, 0.08)',
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#7C6FFF',
                        pointRadius: 5,
                    },
                    {
                        label: 'Meta ($)',
                        data: [4000, 4000, 4500, 4500, 7000, 7000],
                        borderColor: '#00D4A8',
                        backgroundColor: 'transparent',
                        borderDash: [5, 5],
                        tension: 0,
                        pointRadius: 0,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { labels: { color: '#6B7280', font: { size: 12 } } },
                    tooltip: {
                        backgroundColor: '#111',
                        titleColor: 'white',
                        bodyColor: '#6B7280',
                        borderColor: 'rgba(124,111,255,0.3)',
                        borderWidth: 1,
                    },
                },
                scales: {
                    x: {
                        ticks: { color: '#6B7280' },
                        grid: { color: 'rgba(255,255,255,0.04)' },
                    },
                    y: {
                        ticks: {
                            color: '#6B7280',
                            callback: (v) => '$' + Number(v).toLocaleString(),
                        },
                        grid: { color: 'rgba(255,255,255,0.04)' },
                    },
                },
            },
        });
    }

    /* ngOnDestroy se ejecuta cuando el componente se destruye.
       Limpiamos el grafico para evitar fugas de memoria (memory leaks) */
    ngOnDestroy(): void {
        this.chart?.destroy();
    }
}