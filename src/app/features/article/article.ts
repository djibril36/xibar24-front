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

  // 👇 Nouvelle méthode pour charger les articles similaires
  private loadSimilarArticles(categorySlug: string, currentArticleId: number): void {
    this.articleService.getArticlesByCategory(categorySlug)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(articles => {
        // On filtre pour ne pas afficher l'article en cours et on prend les 3 premiers
        this.similarArticles = articles
          .filter(a => a.id !== currentArticleId)
          .slice(0, 3);

        this.cdr.detectChanges();
      });
  }
}
