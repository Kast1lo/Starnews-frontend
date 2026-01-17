import { Component, inject, OnInit, signal } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { FileUploadModule } from 'primeng/fileupload';
import { Button } from "primeng/button";
import { ButtonModule } from 'primeng/button';
import { Article, ArticlesService } from '../../services/articles-service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CreateArticleDto } from '../../interfaces/article/create-article.dto';
import { Card } from "primeng/card";

@Component({
  selector: 'app-article-creates',
  imports: [InputTextModule, TextareaModule, FileUploadModule, Button, ButtonModule, FormsModule, ReactiveFormsModule, Card],
  templateUrl: './article-creates.html',
  styleUrl: './article-creates.scss',
})
export class ArticleCreates implements OnInit {
  constructor() {}
  private articlesService = inject(ArticlesService);
  private router = inject(Router);

  form = inject(FormBuilder).group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    content: ['', [Validators.required, Validators.minLength(20)]],
    expert: ['', Validators.required],
    isPublished: [false],
  });

  loading = this.articlesService.loading;
  error = signal<string | null>(null);

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const dto: CreateArticleDto = this.form.value as CreateArticleDto;
    this.articlesService.createArticle(dto).subscribe({
      next: (article) => {
        this.router.navigate(['/articles', article.id]);
      },
      error: () => {
        this.error.set('Ошибка при создании статьи');
      }
    });
  }

  articles = signal<Article[]>([]);
  ngOnInit() {
    this.articlesService.getFeed({ page: 1, limit: 10 }).subscribe(res => {
      this.articles.set(res.items);
    });
  }
  goToArticle(id: number) {
    console.log('Открыть статью', id);
  }
}
