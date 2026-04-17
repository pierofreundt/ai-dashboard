import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AiService } from '../../core/services/ai.service';

/* Interfaz local — solo la usamos en este componente */
interface Message {
    role: 'user' | 'ai';
    text: string;
}

@Component({
    standalone: true,
    imports: [FormsModule, CommonModule],
    selector: 'app-chat-widget',
    template: `
    <div class="chat-widget">

      <!-- Encabezado del chat -->
      <div class="chat-header">
        <h3>Asistente IA</h3>
        <span class="chat-status" [class.loading]="ai.loading()">
          {{ ai.loading() ? 'Analizando...' : 'Listo' }}
        </span>
      </div>

      <!-- Area de mensajes -->
      <div class="chat-messages">

        <!-- Se muestra solo cuando no hay mensajes aun -->
        @if (messages().length === 0) {
          <div class="chat-empty">
            <p>Hazme una pregunta sobre los datos de tu dashboard.</p>
            <div class="chat-suggestions">
              @for (s of suggestions; track s) {
                <button class="suggestion-chip" (click)="askSuggestion(s)">{{ s }}</button>
              }
            </div>
          </div>
        }

        <!-- Lista de mensajes del historial -->
        @for (msg of messages(); track $index) {
          <div class="message" [class.user]="msg.role === 'user'" [class.ai]="msg.role === 'ai'">
            <p>{{ msg.text }}</p>
          </div>
        }

        <!-- Animacion de "escribiendo..." mientras la IA piensa -->
        @if (ai.loading()) {
          <div class="message ai">
            <div class="typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>
        }

        <!-- Mensaje de error si algo falla -->
        @if (ai.error()) {
          <div class="chat-error">{{ ai.error() }}</div>
        }

      </div>

      <!-- Input para escribir la pregunta -->
      <div class="chat-input-area">
        <input
          [(ngModel)]="question"
          placeholder="Escribe tu pregunta..."
          (keyup.enter)="ask()"
          [disabled]="ai.loading()"
          class="chat-input"
        />
        <button class="chat-btn" (click)="ask()" [disabled]="ai.loading() || !question.trim()">
          {{ ai.loading() ? '...' : 'Enviar' }}
        </button>
      </div>

    </div>
  `,
    styles: [`
    .chat-widget {
      background: rgba(255,255,255,0.03);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.07);
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }
    .chat-header {
      padding: 1rem 1.25rem;
      border-bottom: 1px solid rgba(255,255,255,0.06);
      display: flex;
      align-items: center;
      justify-content: space-between;
      h3 { color: white; margin: 0; font-size: 0.9rem; font-weight: 600; }
      .chat-status {
        font-size: 0.72rem;
        color: #00D4A8;
        &.loading { color: #F59E0B; }
      }
    }
    .chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      min-height: 0;
    }
    .chat-empty {
      color: var(--color-text-muted);
      font-size: 0.82rem;
      text-align: center;
      margin-top: 0.5rem;
    }
    .chat-suggestions {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }
    .suggestion-chip {
      background: rgba(124, 111, 255, 0.08);
      border: 1px solid rgba(124, 111, 255, 0.2);
      color: rgba(124,111,255,0.9);
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 0.75rem;
      cursor: pointer;
      text-align: left;
      transition: background 0.2s;
      &:hover { background: rgba(124, 111, 255, 0.15); }
    }
    .message {
      p {
        margin: 0;
        font-size: 0.83rem;
        line-height: 1.55;
        padding: 8px 12px;
        border-radius: 10px;
        max-width: 90%;
      }
      &.user {
        display: flex;
        justify-content: flex-end;
        p { background: rgba(124,111,255,0.18); color: white; }
      }
      &.ai {
        p { background: rgba(255,255,255,0.05); color: #C8C8D8; }
      }
    }
    .typing-indicator {
      display: flex;
      gap: 4px;
      padding: 10px 12px;
      background: rgba(255,255,255,0.05);
      border-radius: 10px;
      width: fit-content;
      span {
        width: 5px; height: 5px;
        background: #7C6FFF;
        border-radius: 50%;
        animation: bounce 1.2s infinite;
        &:nth-child(2) { animation-delay: 0.2s; }
        &:nth-child(3) { animation-delay: 0.4s; }
      }
    }
    @keyframes bounce {
      0%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-5px); }
    }
    .chat-error {
      background: rgba(255,77,106,0.08);
      border: 1px solid rgba(255,77,106,0.2);
      color: #FF8FA3;
      border-radius: 8px;
      padding: 8px 12px;
      font-size: 0.78rem;
    }
    .chat-input-area {
      padding: 0.875rem 1rem;
      border-top: 1px solid rgba(255,255,255,0.06);
      display: flex;
      gap: 0.5rem;
    }
    .chat-input {
      flex: 1;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 8px;
      padding: 8px 12px;
      color: white;
      font-size: 0.82rem;
      outline: none;
      &:focus { border-color: rgba(124,111,255,0.5); }
      &::placeholder { color: var(--color-text-muted); }
      &:disabled { opacity: 0.4; }
    }
    .chat-btn {
      background: #7C6FFF;
      color: white;
      border: none;
      border-radius: 8px;
      padding: 0 14px;
      height: 34px;
      cursor: pointer;
      font-size: 0.75rem;
      font-weight: 600;
      white-space: nowrap;
      transition: background 0.2s;
      &:hover:not(:disabled) { background: #6A5EE0; }
      &:disabled { opacity: 0.4; cursor: not-allowed; }
    }
  `],
})
export class ChatWidgetComponent {

    /* inject() es la forma moderna de usar servicios en Angular 21.
       Reemplaza al constructor con parametros */
    ai = inject(AiService);

    question = '';

    /* Signal local — guarda el historial de mensajes del chat */
    messages = signal<Message[]>([]);

    /* Preguntas de ejemplo que aparecen al inicio */
    suggestions = [
        'Cual es la tendencia de ventas?',
        'Estamos cumpliendo la meta?',
        'Que alerta debo atender primero?',
    ];

    async ask(): Promise<void> {
        const q = this.question.trim();
        if (!q || this.ai.loading()) return;

        /* Agrega el mensaje del usuario al historial */
        this.messages.update(msgs => [...msgs, { role: 'user', text: q }]);
        this.question = '';

        /* Llama a la IA */
        await this.ai.askDashboard(q);

        /* Agrega la respuesta de la IA al historial */
        if (this.ai.response()) {
            this.messages.update(msgs => [...msgs, { role: 'ai', text: this.ai.response() }]);
        }
    }

    askSuggestion(s: string): void {
        this.question = s;
        this.ask();
    }
}