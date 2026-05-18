import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private base = environment.apiUrl;

  register(name: string, email: string, password: string) {
    return this.http.post<{ success: boolean; token: string; message: string }>(
      `${this.base}/api/auth/register`,
      { name, email, password }
    );
  }

  login(email: string, password: string) {
    return this.http.post<{ success: boolean; token: string; message: string }>(
      `${this.base}/api/auth/login`,
      { email, password }
    );
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }
}
