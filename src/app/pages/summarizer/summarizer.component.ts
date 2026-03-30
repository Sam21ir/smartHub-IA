import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { GeminiService } from '../../services/gemini.service';

@Component({
  selector: 'app-summarizer',
  standalone: true,
  imports: [
    FormsModule,
    NgClass,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatCardModule
  ],
  templateUrl: './summarizer.component.html',
  styleUrl: './summarizer.component.scss'
})
export class SummarizerComponent {
  private geminiService = inject(GeminiService);

  sourceText = signal('');
  summary = signal<string | null>(null);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  sourceCharCount = computed(() => this.sourceText().length);
  summaryCharCount = computed(() => this.summary()?.length || 0);

  summarize() {
    if (!this.sourceText().trim()) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.summary.set(null);

    const prompt = `Résume ce texte de manière courte et concise:\n\n${this.sourceText()}`;

    this.geminiService.sendMessage(prompt).subscribe({
      next: (res) => {
        this.summary.set(res);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      }
    });
  }
}
