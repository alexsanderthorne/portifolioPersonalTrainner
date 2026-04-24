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
    { url: 'r3.jpg', legenda: 'Foco em Membros Inferiores' },
    { url: 'r4.jpg', legenda: 'Treino Funcional Dinâmico' },
    { url: 'r5.webp', legenda: 'Alta Intensidade na Musculação' },
    { url: 'r6.jpg', legenda: 'Correção de Postura e Biomecânica' },
    { url: 'r2.jpg', legenda: 'Definição e Performance' },
    { url: 'r7.jpg', legenda: 'Acompanhamento Presencial' }
  ];
    
}