import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private http = inject(HttpClient);
  private apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models';

  // Envoie un message texte à Gemini via l'API REST
  sendMessage(prompt: string): Observable<string> {
    const url = `${this.apiUrl}/gemini-2.5-flash:generateContent?key=${environment.geminiApiKey}`;
    const body = {
      contents: [{ parts: [{ text: prompt }] }]
    };

    return this.http.post<any>(url, body).pipe(
      map(response => response.candidates?.[0]?.content?.parts?.[0]?.text || 'Aucune réponse de Gemini.'),
      catchError(err => {
        console.error('Erreur appel API Gemini: ', err);
        return throwError(() => new Error('Erreur de communication avec l\'API Gemini. Vérifiez votre clé d\'API.'));
      })
    );
  }

  // Analyse une image avec un prompt
  analyzeImage(base64Image: string, mimeType: string, prompt: string = 'Que vois-tu sur cette image ?'): Observable<string> {
    const url = `${this.apiUrl}/gemini-2.5-flash:generateContent?key=${environment.geminiApiKey}`;
    // Retirer le préfixe data:image/...;base64, si présent
    const base64Data = base64Image.replace(/^data:image\/[a-z]+;base64,/, '');

    const body = {
      contents: [{
        parts: [
          { text: prompt },
          {
            inline_data: {
              mime_type: mimeType,
              data: base64Data
            }
          }
        ]
      }]
    };

    return this.http.post<any>(url, body).pipe(
      map(response => response.candidates?.[0]?.content?.parts?.[0]?.text || 'Aucune description d\'image.'),
      catchError(err => {
        console.error('Erreur appel Vision:', err);
        return throwError(() => new Error('Erreur lors de l\'analyse de l\'image par Gemini.'));
      })
    );
  }
}
