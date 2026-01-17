// src/app/services/articles.service.ts
import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { CreateArticleDto } from '../interfaces/article/create-article.dto';

export interface Article {
  id: number;
  title: string;
  content: string;
  expert: string;
  image?: string;
  isPublished: boolean;
  publishedAt?: string;
  author: { id: number; username: string; name?: string };
  category?: { id: number; name: string };
  createdAt: string;
  updatedAt: string;
}

export interface ArticlesResponse {
  items: Article[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

@Injectable({ providedIn: 'root' })
export class ArticlesService {
  private apiUrl = 'http://localhost:4100/articles';

  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {}

  createArticle(dto: CreateArticleDto): Observable<Article> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.post<Article>(this.apiUrl, dto).pipe(
      tap(() => this.loading.set(false)),
      catchError(err => {
        this.loading.set(false);
        const msg = err.status === 401 ? 'Требуется авторизация' : 'Ошибка создания поста';
        this.error.set(msg);
        return throwError(() => err);
      })
    );
  }
  
  getFeed(params: { page?: number; limit?: number; categoryId?: number } = {}): Observable<ArticlesResponse> {
    const query = new URLSearchParams();
    if (params.page) query.set('page', params.page.toString());
    if (params.limit) query.set('limit', params.limit.toString());
    if (params.categoryId) query.set('categoryId', params.categoryId.toString());

    return this.http.get<ArticlesResponse>(`${this.apiUrl}?${query.toString()}`);
  }

  getUserArticles(userId: number, params: { page?: number; limit?: number } = {}): Observable<ArticlesResponse> {
    const query = new URLSearchParams();
    if (params.page) query.set('page', params.page.toString());
    if (params.limit) query.set('limit', params.limit.toString());

    return this.http.get<ArticlesResponse>(`${this.apiUrl}/users/${userId}/articles?${query.toString()}`);
  }

  getMyArticles(params: { page?: number; limit?: number; includeDrafts?: boolean } = {}): Observable<ArticlesResponse> {
    const query = new URLSearchParams();
    if (params.page) query.set('page', params.page.toString());
    if (params.limit) query.set('limit', params.limit.toString());
    if (params.includeDrafts) query.set('includeDrafts', 'true');

    return this.http.get<ArticlesResponse>(`${this.apiUrl}/my?${query.toString()}`);
  }
}