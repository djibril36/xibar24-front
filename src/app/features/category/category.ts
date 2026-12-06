import { Component, OnDestroy, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Article } from '../../core/models/article.model';
import { ArticleService } from '../../core/services/article';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './category.html',
  styleUrl: './category.scss',
})
export class Category implements OnInit, OnDestroy {
  categorySlug = 'economie';
  categoryTitle = 'ÉCONOMIE';
  selectedSubcategory = 'Tout';

  subcategories: string[] = [];
  articles: Article[] = [];

  private readonly destroy$ = new Subject<void>();

  // Injection moderne
  private readonly route = inject(ActivatedRoute);
  private readonly articleService = inject(ArticleService);
  private readonly cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        const newSlug = (params.get('slug') ?? 'economie').toLowerCase();

        this.categorySlug = newSlug;
        this.categoryTitle = this.getCategoryTitle(newSlug);
        this.selectedSubcategory = 'Tout';

        this.loadArticles();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadArticles(): void {
    // Appel au service qui s'occupe de filtrer les articles
    this.articleService.getArticlesByCategory(this.categorySlug)
      .pipe(takeUntil(this.destroy$))
      .subscribe((fetchedArticles) => {

        this.articles = fetchedArticles;

        // On extrait les sous-catégories uniques à partir des articles reçus
        this.subcategories = [
          ...new Set(
            this.articles
              .map((article) => article.sousCategorie)
              .filter((subcategory): subcategory is string => !!subcategory)
          ),
        ];

        // Force Angular à mettre à jour l'interface
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      });
  }

  get filteredArticles(): Article[] {
    return this.articles.filter(
      (article) =>
        this.selectedSubcategory === 'Tout' ||
        article.sousCategorie === this.selectedSubcategory
    );
  }

  selectSubcategory(subcategory: string): void {
    this.selectedSubcategory = subcategory;
  }

  getImageUrl(image: any): string {
    if (typeof image === 'string') return image;
    if (image?.url) return image.url;
    if (image?.data?.attributes?.url) return image.data.attributes.url;
    if (image?.formats?.medium?.url) return image.formats.medium.url;
    if (image?.data?.attributes?.formats?.medium?.url) return image.data.attributes.formats.medium.url;
    return '/assets/images/article-placeholder.jpg';
  }

  private getCategoryTitle(slug: string): string {
    const titles: Record<string, string> = {
      afrique: 'AFRIQUE',
      internationale: 'INTERNATIONALE',
      international: 'INTERNATIONAL',
      politique: 'POLITIQUE',
      economie: 'ÉCONOMIE',
      societe: 'SOCIÉTÉ',
      culture: 'CULTURE',
      sport: 'SPORT',
      'faits-divers': 'FAITS DIVERS',
      'tech-science': 'TECH & SCIENCE',
      technologie: 'TECHNOLOGIE',
      sante: 'SANTÉ',
    };
    return titles[slug] ?? slug.replace(/-/g, ' ').toUpperCase();
  }
}
