import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { GeminiService } from '../../services/gemini.service';

interface FAQItem {
  id: number;
  question: string;
  answer: string | null;
  loading: boolean;
  error: string | null;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, MatExpansionModule, MatProgressSpinnerModule, MatIconModule],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss'
})
export class FaqComponent {
  private geminiService = inject(GeminiService);

  faqs = signal<FAQItem[]>([
    { id: 1, question: "Qu'est-ce que l'injection de dépendances dans Angular ?", answer: null, loading: false, error: null },
    { id: 2, question: "Comment fonctionnent les Signals par rapport à RxJS ?", answer: null, loading: false, error: null },
    { id: 3, question: "Pourquoi utiliser des Standalone Components avec Angular 17+ ?", answer: null, loading: false, error: null },
    { id: 4, question: "Comment le routage (Routing) est-il géré dans Angular ?", answer: null, loading: false, error: null },
    { id: 5, question: "Quelle est la différence entre NgOnInit et NgOnChanges ?", answer: null, loading: false, error: null }
  ]);

  fetchAnswer(faq: FAQItem) {
    // Si déjà répondu ou en cours de chargement, on ignore
    if (faq.answer || faq.loading) return;

    // Mise à jour de l'état pour ce point de FAQ
    this.updateFaq(faq.id, { loading: true, error: null });

    const prompt = `Réponds brièvement et clairement à cette question sur le framework Angular: "${faq.question}"`;

    this.geminiService.sendMessage(prompt).subscribe({
      next: (response) => {
        this.updateFaq(faq.id, { answer: response, loading: false });
      },
      error: (err) => {
        this.updateFaq(faq.id, { error: err.message, loading: false });
      }
    });
  }

  private updateFaq(id: number, partialData: Partial<FAQItem>) {
    this.faqs.update(items => 
      items.map(item => item.id === id ? { ...item, ...partialData } : item)
    );
  }
}
