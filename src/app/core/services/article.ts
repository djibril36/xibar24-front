import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { map, catchError, shareReplay } from 'rxjs/operators';
import { Article, ContentBlock } from '../../core/models/article.model';

export interface HomeData {
  hero: Article[];
  essentiel: Article[];
  minutes: Article[];
  dernieres: Article[];
  hot: Article[];
}

interface ApiArticleResponse {
  total: number;
  pages: number;
  page: number;
  articles: Article[];
}

interface ApiFilters {
  categorie?: string;
  sous_categorie?: string;
  priorite?: string;
  format?: string;
  choix_redaction?: boolean;
  per_page?: number;
  page?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  private readonly apiBase = 'https://editeur.xibar24.info/wp-json/xibar24/v1/articles';

  private homeCache$?: Observable<HomeData>;
  private articleCache = new Map<number, Observable<Article | undefined>>();

  constructor(private http: HttpClient) {}

  /* ═══════════════════════════════════════════════════════════
     MÉTHODES PUBLIQUES (mêmes signatures que ton ancien service)
     ═══════════════════════════════════════════════════════════ */

  getArticleById(id: number): Observable<Article | undefined> {
    if (this.articleCache.has(id)) {
      return this.articleCache.get(id)!;
    }

    const url = `https://editeur.xibar24.info/wp-json/wp/v2/posts/${id}`;
    const obs$ = this.http.get<any>(url).pipe(
      map(response => this.mapWpPostToArticle(response)),
      catchError(err => {
        console.error(`Erreur récupération article ${id}:`, err);
        return of(undefined);
      }),
      shareReplay(1)
    );

    this.articleCache.set(id, obs$);
    return obs$;
  }

  getArticlesByCategory(slug: string): Observable<Article[]> {
    return this.fetchArticles({ categorie: slug, per_page: 50 })
      .pipe(map(res => res.articles));
  }

  getArticlesBySubCategory(slug: string): Observable<Article[]> {
    return this.fetchArticles({ sous_categorie: slug, per_page: 50 })
      .pipe(map(res => res.articles));
  }

  getArticlesByPriority(priorite: string): Observable<Article[]> {
    return this.fetchArticles({ priorite, per_page: 50 })
      .pipe(map(res => res.articles));
  }

  getArticlesByFormat(format: string): Observable<Article[]> {
    return this.fetchArticles({ format, per_page: 50 })
      .pipe(map(res => res.articles));
  }

  getChoixRedaction(): Observable<Article[]> {
    return this.fetchArticles({ choix_redaction: true, per_page: 50 })
      .pipe(map(res => res.articles));
  }

  getLatestArticles(limit: number = 10): Observable<Article[]> {
    return this.fetchArticles({ per_page: limit })
      .pipe(map(res => res.articles));
  }

  getHomeData(): Observable<HomeData> {
    if (this.homeCache$) {
      return this.homeCache$;
    }

    this.homeCache$ = forkJoin({
      hero: this.fetchArticles({ choix_redaction: true, priorite: 'haute', per_page: 2 })
        .pipe(map(res => res.articles)),
      essentiel: this.fetchArticles({ choix_redaction: true, per_page: 4 })
        .pipe(map(res => res.articles)),
      minutes: this.fetchArticles({ sous_categorie: 'societe-interview', per_page: 3 })
        .pipe(map(res => res.articles), catchError(() => of([]))),
      dernieres: this.fetchArticles({ per_page: 3 })
        .pipe(map(res => res.articles)),
      hot: this.fetchArticles({ priorite: 'haute', per_page: 5 })
        .pipe(map(res => res.articles), catchError(() => of([]))),
    }).pipe(shareReplay(1));

    return this.homeCache$;
  }

  clearCache(): void {
    this.homeCache$ = undefined;
    this.articleCache.clear();
  }

  /* ═══════════════════════════════════════════════════════════
     MÉTHODES PRIVÉES
     ═══════════════════════════════════════════════════════════ */

  private fetchArticles(filters: ApiFilters): Observable<ApiArticleResponse> {
    let params = new HttpParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        params = params.set(key, String(value));
      }
    });

    return this.http.get<ApiArticleResponse>(this.apiBase, { params }).pipe(
      catchError(err => {
        console.error('Erreur API Xibar24:', err);
        return of({ total: 0, pages: 0, page: 1, articles: [] });
      })
    );
  }

  private mapWpPostToArticle(wpPost: any): Article {
    const x = wpPost.xibar24 ?? {};

    return {
      id: x.id ?? wpPost.id,
      titre: x.titre ?? wpPost.title?.rendered ?? '',
      resume: x.resume ?? '',
      image: x.image ?? null,
      contenu: x.contenu ?? [],
      categorie: x.categorie ?? null,
      sousCategorie: x.sousCategorie ?? null,
      date: x.date ?? '',
      datePublication: x.datePublication ?? '',
      choixRedaction: x.choixRedaction ?? false,
      auteur: x.auteur ?? { id: 0, nom: '', avatar: '' },
      priorite: x.priorite ?? null,
      format: x.format ?? null,
      createdAt: x.createdAt ?? '',
      updatedAt: x.updatedAt ?? '',
      publishedAt: x.publishedAt ?? '',
    };
  }
}