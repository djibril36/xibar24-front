import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
 templateUrl: './footer.html',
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
  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
