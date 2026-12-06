import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common'; // Nécessaire pour [ngClass]

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, NgClass], // Ajout des imports nécessaires
  templateUrl: './footer.html', // ou footer.component.html selon votre nom
  styleUrl: './footer.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  // Liens des réseaux sociaux centralisés ici
  socialLinks = [
    { name: 'X', url: 'https://x.com/votre-compte', class: 'social-x' },
    { name: 'YouTube', url: 'https://youtube.com/@votre-chaine', class: 'social-yt' },
    { name: 'WhatsApp', url: 'https://wa.me/221000000000', class: 'social-wa' }
  ];
}
