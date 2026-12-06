import { HttpClient, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, firstValueFrom, throwError } from 'rxjs';

type Session = { token: string; email: string; expiresAt: string };
const KEY = 'orbe-session';

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly session = signal<Session | null>(this.restore());

  /** The session, or null once it has expired. */
  current(): Session | null {
    const session = this.session();
    return session && Date.parse(session.expiresAt) > Date.now() ? session : null;
  }

  async signIn(email: string, password: string) {
    const session = await firstValueFrom(this.http.post<Session>('/api/auth/login', { email, password }));
    sessionStorage.setItem(KEY, JSON.stringify(session));
    this.session.set(session);
  }

  signOut() {
    sessionStorage.removeItem(KEY);
    this.session.set(null);
  }

  private restore(): Session | null {
    try {
      return JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    } catch {
      return null;
    }
  }
}

export const signedIn: CanActivateFn = (_route, state) =>
  inject(Auth).current() ? true : inject(Router).createUrlTree(['/login'], { queryParams: { next: state.url } });

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith('/api/admin/')) return next(request);
  const auth = inject(Auth);
  const router = inject(Router);
  const token = auth.current()?.token;
  return next(token ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        auth.signOut();
        void router.navigate(['/login'], { queryParams: { next: router.url } });
      }
      return throwError(() => error);
    }),
  );
};
