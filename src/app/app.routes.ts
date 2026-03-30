import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'chat',
    loadComponent: () => import('./pages/chat/chat.component').then(m => m.ChatComponent)
  },
  {
    path: 'summarizer',
    loadComponent: () => import('./pages/summarizer/summarizer.component').then(m => m.SummarizerComponent)
  },
  {
    path: 'image-analyzer',
    loadComponent: () => import('./pages/image-analyzer/image-analyzer.component').then(m => m.ImageAnalyzerComponent)
  },
  {
    path: 'faq',
    loadComponent: () => import('./pages/faq/faq.component').then(m => m.FaqComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
