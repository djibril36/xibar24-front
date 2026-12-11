import { Component, OnInit, inject, ChangeDetectorRef, DestroyRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Article, Auteur } from '../../core/models/article.model';
import { ArticleService } from '../../core/services/article';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  templateUrl: './article.html',
  styleUrl: './article.scss',
})
export class ArticleComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly articleService = inject(ArticleService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  article: Article | null = null;
  similarArticles: Article[] = [];
  isLoading = true;

  /* ═══════════════════════════════════════════════════════════
     AUTEURS → AVATARS (chaîne de fallback par nom)
     ═══════════════════════════════════════════════════════════ */
private readonly AUTHOR_AVATARS: Record<string, string[]> = {
  'Matar NIANG': [
    // Homme noir – portrait Unsplash (libre de droits)
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    // Fallback : index randomuser souvent utilisé pour des profils masculins noirs
    'https://randomuser.me/api/portraits/men/32.jpg',
  ],
  'Gervais WALLY': [
    // Homme noir – autre portrait Unsplash
    'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=150&h=150&fit=crop&crop=face',
    'https://randomuser.me/api/portraits/men/45.jpg',
  ],
  'Saly BA': [
    // Femme noire – portrait Unsplash
    'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face',
    // Fallback : index randomuser souvent utilisé pour des profils féminins noirs
    'https://randomuser.me/api/portraits/women/44.jpg',
  ],
};

  /** Index courant dans la chaîne (par nom) après une erreur */
  private readonly avatarIndex = new Map<string, number>();

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const id = params.get('id');
        if (id) {
          this.loadArticle(Number(id));
        } else {
          this.isLoading = false;
        }
      });
  }

  isAuteurObjet(auteur: any): auteur is Auteur {
    return auteur !== null && typeof auteur === 'object' && 'nom' in auteur;
  }

  getImageUrl(image: any): string {
    if (typeof image === 'string') return image;
    if (image?.url) return image.url;
    if (image?.data?.attributes?.url) return image.data.attributes.url;
    if (image?.formats?.medium?.url) return image.formats.medium.url;
    if (image?.data?.attributes?.formats?.medium?.url) return image.data.attributes.formats.medium.url;
    return '/assets/images/article-placeholder.jpg';
  }

  private loadArticle(id: number): void {
    this.isLoading = true;

    this.articleService.getArticleById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (foundArticle) => {
          this.article = foundArticle || null;
          this.isLoading = false;

          if (this.article && this.article.categorie) {
            this.loadSimilarArticles(this.article.categorie.slug, this.article.id);
          }

          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Erreur chargement article', err);
          this.isLoading = false;
        }
      });
  }

  private loadSimilarArticles(categorySlug: string, currentArticleId: number): void {
    this.articleService.getArticlesByCategory(categorySlug)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(articles => {
        this.similarArticles = articles
          .filter(a => a.id !== currentArticleId)
          .slice(0, 3);

        this.cdr.detectChanges();
      });
  }

  /* ═══════════════════════════════════════════════════════════
     HELPERS AUTEUR
     ═══════════════════════════════════════════════════════════ */

  auteurNom(auteur: any): string {
    if (this.isAuteurObjet(auteur)) return auteur.nom;
    return typeof auteur === 'string' && auteur ? auteur : 'La Rédaction';
  }

  auteurRole(auteur: any): string | null {
    return this.isAuteurObjet(auteur) ? ((auteur as any).role ?? null) : null;
  }

  /**
   * Renvoie TOUJOURS une URL d'avatar valide (jamais null) :
   *  - si le nom est dans AUTHOR_AVATARS → on prend l'URL courante de la chaîne
   *  - sinon → on génère un SVG inline (data URI) avec les initiales
   * Jamais d'image cassée.
   */
  auteurAvatar(auteur: any): string {
    const nom = this.auteurNom(auteur);
    const chain = this.AUTHOR_AVATARS[nom];

    if (chain && chain.length > 0) {
      const idx = Math.min(this.avatarIndex.get(nom) ?? 0, chain.length - 1);
      // Si toutes les URLs de la chaîne ont échoué → SVG inline
      if (idx >= chain.length) return this.buildSvgAvatar(nom);
      return chain[idx];
    }

    return this.buildSvgAvatar(nom);
  }

  /** Handler (error) : passe à l'URL suivante ou bascule sur le SVG */
  onAvatarError(nom: string): void {
    const chain = this.AUTHOR_AVATARS[nom];
    if (!chain) return;
    const current = this.avatarIndex.get(nom) ?? 0;
    this.avatarIndex.set(nom, current + 1);
    this.cdr.detectChanges();
  }

  initiales(nom: string): string {
    return nom
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(p => p[0]?.toUpperCase() ?? '')
      .join('');
  }

  /** Génère un SVG data URI avec les initiales (aucune requête réseau, jamais cassé) */
  buildSvgAvatar(nom: string): string {
    const init = this.initiales(nom);
    const hue = this.hashHue(nom);
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88" width="88" height="88">` +
        `<rect width="88" height="88" rx="44" fill="hsl(${hue},65%,45%)"/>` +
        `<text x="44" y="56" font-family="system-ui,-apple-system,sans-serif" ` +
          `font-size="34" font-weight="700" fill="#fff" text-anchor="middle">${init}</text>` +
      `</svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  private hashHue(nom: string): number {
    let hash = 0;
    for (let i = 0; i < nom.length; i++) {
      hash = nom.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash) % 360;
  }
}
