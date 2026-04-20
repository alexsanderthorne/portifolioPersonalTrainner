import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
interface Servico {
  titulo: string;
  descricao: string;
  icone: string; // Pode ser uma classe do FontAwesome ou caminho de imagem
}

// Adicione esta interface ou use a lógica dentro da classe
interface FotoTreino {
  url: string;
  legenda: string;
}

@Component({
  selector: 'app-personal-trainer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './personal-trainer.component.html',
  styleUrls: ['./personal-trainer.component.css']
})
export class PersonalTrainerComponent {

  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    // Bloqueia o scroll do corpo quando o menu está aberto
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : 'auto';
  }
  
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
    this.isMenuOpen = false; // Fecha o menu ao clicar
    document.body.style.overflow = 'auto';
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  fotos: FotoTreino[] = [
    { url: 'assets/treino-1.jpg', legenda: 'Foco em Membros Inferiores' },
    { url: 'assets/treino-2.jpg', legenda: 'Treino Funcional Dinâmico' },
    { url: 'assets/treino-3.jpg', legenda: 'Alta Intensidade na Musculação' },
    { url: 'assets/treino-4.jpg', legenda: 'Correção de Postura e Biomecânica' },
    { url: 'assets/treino-5.jpg', legenda: 'Definição e Performance' },
    { url: 'assets/treino-6.jpg', legenda: 'Acompanhamento Presencial' }
  ];
    
}