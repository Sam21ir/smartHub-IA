import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  features = [
    {
      title: 'Chat IA',
      icon: 'chat',
      description: 'Discutez avec Gemini comme s\'il s\'agissait de ChatGPT. Posez toutes vos questions.',
      link: '/chat'
    },
    {
      title: 'Résumeur de texte',
      icon: 'summarize',
      description: 'Collez un long texte et obtenez un résumé concis en quelques secondes.',
      link: '/summarizer'
    },
    {
      title: 'Analyse d\'image',
      icon: 'image_search',
      description: 'Importez une image et demandez à Gemini Vision de vous la décrire en détail.',
      link: '/image-analyzer'
    },
    {
      title: 'FAQ Intelligente',
      icon: 'help_outline',
      description: 'Posez des questions techniques sur Angular et obtenez des réponses dynamiques.',
      link: '/faq'
    }
  ];
}
