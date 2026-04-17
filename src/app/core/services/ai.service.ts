import { Injectable, signal } from '@angular/core';

/* @Injectable dice que esta clase puede ser inyectada en otros componentes.
   providedIn: 'root' significa que hay UNA sola instancia para toda la app */
@Injectable({ providedIn: 'root' })
export class AiService {

    /* ================================================
       PEGA TU API KEY DE GROQ AQUI
       Consiguela gratis en: https://console.groq.com
       ================================================ */
    private apiKey = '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';
    private apiUrl = 'https://api.groq.com/openai/v1/chat/completions';

    /* Signals — Estado reactivo de la IA.
       Cuando cambian, Angular actualiza el HTML automaticamente */
    response = signal('');
    loading = signal(false);
    error = signal('');

    async askDashboard(question: string): Promise<void> {
        this.loading.set(true);
        this.response.set('');
        this.error.set('');

        try {
            /* fetch es JavaScript nativo para hacer llamadas HTTP.
               No necesitamos instalar nada extra */
            const res = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'llama-3.3-70b-versatile',  // modelo de IA que usaremos
                    max_tokens: 300,                     // maximo de palabras en la respuesta
                    messages: [
                        {
                            /* El rol "system" es el contexto que le damos a la IA.
                               Aqui le decimos quien es y que datos tiene disponibles */
                            role: 'system',
                            content: `Eres un analista de datos para un dashboard empresarial.
Datos actuales:
- Usuarios activos: 1,240 (+12% vs mes anterior)
- Ventas totales: $8,400 (+5% vs mes anterior)
- Tareas completadas: 32 de 50
- Alertas activas: 3
Responde siempre en español, de forma breve y clara (maximo 3 oraciones).`,
                        },
                        {
                            /* El rol "user" es la pregunta que escribe el usuario */
                            role: 'user',
                            content: question,
                        },
                    ],
                }),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err?.error?.message ?? `HTTP ${res.status}`);
            }

            const data = await res.json();
            const text = data.choices?.[0]?.message?.content ?? '';
            this.response.set(text);

        } catch (err: any) {
            console.error('AI Error:', err);
            this.error.set(err?.message ?? 'Error al conectar con la IA.');
        } finally {
            /* finally siempre se ejecuta, haya error o no */
            this.loading.set(false);
        }
    }
}
