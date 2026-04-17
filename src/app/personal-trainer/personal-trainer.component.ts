import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
interface Servico {
  titulo: string;
  descricao: string;
  icone: string; // Pode ser uma classe do FontAwesome ou caminho de imagem
}

@Component({
  selector: 'app-personal-trainer',
  standalone: true, // ADICIONE ISSO
  imports: [CommonModule], // ADICIONE ISSO
  templateUrl: './personal-trainer.component.html',
  styleUrls: ['./personal-trainer.component.css']
})
export class PersonalTrainerComponent {
  
  servicos: Servico[] = [
    {
      titulo: 'Treino Funcional',
      descricao: 'Movimentos naturais para melhorar sua mobilidade, equilíbrio e queima calórica.',
      icone: 'bi-lightning-charge'
    },
    {
      titulo: 'Musculação Estética',
      descricao: 'Foco em hipertrofia e definição feminina, respeitando sua biomecânica.',
      icone: 'bi-award'
    },
    {
      titulo: 'Foco em Glúteos e Pernas',
      descricao: 'Protocolos específicos para membros inferiores com alta intensidade.',
      icone: 'bi-person-check'
    },
    {
      titulo: 'Consultoria Online',
      descricao: 'Acompanhamento de onde você estiver com treinos personalizados via app.',
      icone: 'bi-phone'
    }
  ];

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}