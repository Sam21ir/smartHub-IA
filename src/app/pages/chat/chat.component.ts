import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { GeminiService } from '../../services/gemini.service';

interface Message {
  role: 'user' | 'gemini';
  text: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    FormsModule,
    NgClass,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent {
  private geminiService = inject(GeminiService);

  // State
  messages = signal<Message[]>([]);
  userInput = signal('');
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  sendMessage() {
    const text = this.userInput().trim();
    if (!text) return;

    // Ajouter le message utilisateur à l'historique
    this.messages.update(msgs => [...msgs, { role: 'user', text }]);
    this.userInput.set('');
    this.isLoading.set(true);
    this.errorMessage.set(null);

    // Contexte complet : on envoie tout l'historique (pour simplifier avec l'API bas niveau, on concatène)
    const historyContext = this.messages()
      .map(m => (m.role === 'user' ? 'Utilisateur: ' : 'Gemini: ') + m.text)
      .join('\n');
    
    // Appel du service Gemini
    this.geminiService.sendMessage(historyContext + '\nGemini:').subscribe({
      next: (response) => {
        this.messages.update(msgs => [...msgs, { role: 'gemini', text: response }]);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      }
    });
  }
}
