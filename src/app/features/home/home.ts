import { Component, OnInit, inject, ChangeDetectorRef, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ArticleSliderComponent } from '../../shared/components/article-slider/article-slider';
import { Article } from '../../core/models/article.model';
import { ArticleService } from '../../core/services/article';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ArticleSliderComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {
  private readonly articleService = inject(ArticleService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  articles: Article[] = [];          // Slider hero
  essentielArticles: Article[] = []; // L'essentiel du jour
  minutesXamle: Article[] = [];      // Les minutes xamlé
  dernieresActus: Article[] = [];    // Dernières actualités
  hotNews: Article[] = [];           // Choix de la rédaction

  ngOnInit(): void {
    this.articleService.getHomeData()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data: { hero: Article[]; essentiel: Article[]; minutes: Article[]; dernieres: Article[]; hot: Article[]; }) => {
        this.articles = data.hero;
        this.essentielArticles = data.essentiel;
        this.minutesXamle = data.minutes;
        this.dernieresActus = data.dernieres;
        this.hotNews = data.hot;
        this.cdr.detectChanges();
      });
  }
}
