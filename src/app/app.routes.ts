import { Routes } from '@angular/router';
import { PersonalTrainerComponent } from './personal-trainer/personal-trainer.component';

export const routes: Routes = [
  {
    path: '', // Quando o caminho estiver vazio (página inicial)
    component: PersonalTrainerComponent, // Carrega sua landing page
    title: 'Personal Trainer | Foco Feminino' // Título que aparece na aba do navegador
  },
  {
    path: '**', // Rota curinga para caminhos que não existem
    redirectTo: '', // Redireciona de volta para a landing page
    pathMatch: 'full'
  }
];