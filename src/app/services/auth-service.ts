// src/app/services/auth.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export interface User {
  id: number;
  username: string;
  email: string;
  name?: string; // если есть в схеме
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:4100'; 

  currentUser = signal<User | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);
  success = signal(false);

  isAuthenticated = computed(() => !!this.currentUser() || !!localStorage.getItem('access_token'));

  constructor(private http: HttpClient, private router: Router) {
    this.loadFromStorage();
  }
  login(credentials: LoginRequest): Observable<AuthResponse> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.post<AuthResponse>(`${this.baseUrl}/auth/login`, credentials).pipe(
      tap(res => {
        localStorage.setItem('access_token', res.access_token);
        localStorage.setItem('user', JSON.stringify(res.user));
        this.currentUser.set(res.user);
        this.loading.set(false);
        this.success.set(true);
        this.router.navigate(['/profile']);
      }),
      catchError(err => {
        this.loading.set(false);
        let msg = 'Ошибка входа';
        if (err.status === 401) msg = 'Неверный email или пароль';
        if (err.status === 400) msg = err.error?.message || 'Некорректные данные';
        if (err.status === 0) msg = 'Не удалось подключиться к серверу';
        this.error.set(msg);
        return throwError(() => new Error(msg));
      })
    );
  }
  register(data: RegisterRequest): Observable<AuthResponse> {
    this.loading.set(true);
    this.error.set(null);
    this.success.set(false);

    return this.http.post<AuthResponse>(`${this.baseUrl}/auth/register`, data).pipe(
      tap(res => {
        localStorage.setItem('access_token', res.access_token);
        localStorage.setItem('user', JSON.stringify(res.user));
        this.currentUser.set(res.user);
        this.success.set(true);
        this.loading.set(false);
        this.router.navigate(['/profile']); // или на /main-page после регистрации
      }),
      catchError(err => {
        this.loading.set(false);
        let msg = 'Ошибка регистрации';
        if (err.status === 409) msg = 'Пользователь с таким email или username уже существует';
        if (err.status === 400) msg = err.error?.message || 'Некорректные данные';
        this.error.set(msg);
        return throwError(() => new Error(msg));
      })
    );
  }
  fetchCurrentUser(): Observable<User> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<User>(`${this.baseUrl}/users/profile`).pipe(
      tap(user => {
        this.currentUser.set(user);
        localStorage.setItem('user', JSON.stringify(user));
        this.loading.set(false);
      }),
      catchError(err => {
        this.loading.set(false);

        if (err.status === 401) {
          this.logout();
          this.error.set('Сессия истекла. Войдите заново.');
        } else {
          this.error.set('Не удалось загрузить профиль');
        }

        return throwError(() => err);
      })
    );
  }
  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }
  private loadFromStorage() {
    const token = localStorage.getItem('access_token');
    const userStr = localStorage.getItem('user');

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr) as User;
        this.currentUser.set(user);
      } catch {
        this.logout();
      }
    }
  }
}