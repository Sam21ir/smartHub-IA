import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { GeminiService } from '../../services/gemini.service';

@Component({
  selector: 'app-image-analyzer',
  standalone: true,
  imports: [
    CommonModule, 
    MatButtonModule, 
    MatIconModule, 
    MatProgressSpinnerModule,
    MatCardModule
  ],
  templateUrl: './image-analyzer.component.html',
  styleUrl: './image-analyzer.component.scss'
})
export class ImageAnalyzerComponent {
  private geminiService = inject(GeminiService);

  imagePreview = signal<string | null>(null);
  imageMimeType = signal<string | null>(null);
  
  analysisResult = signal<string | null>(null);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.match(/image\/(jpeg|png|webp|heic)/)) {
        this.errorMessage.set(`Le format d'image n'est pas supporté (JPEG, PNG, WEBP attendu)`);
        return;
      }
      this.errorMessage.set(null);
      this.analysisResult.set(null);
      this.imageMimeType.set(file.type);
      
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview.set(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  analyzeImage() {
    const base64 = this.imagePreview();
    const mime = this.imageMimeType();
    if (!base64 || !mime) return;

    this.isLoading.set(true);
    this.analysisResult.set(null);
    this.errorMessage.set(null);

    this.geminiService.analyzeImage(base64, mime).subscribe({
      next: (result) => {
        this.analysisResult.set(result);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      }
    });
  }
}
