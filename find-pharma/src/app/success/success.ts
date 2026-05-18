import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-success',
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-md w-full max-w-md p-8 text-center">
        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        @if (type === 'register') {
          <h1 class="text-2xl font-bold text-gray-800 mb-2">Registered Successfully!</h1>
          <p class="text-gray-500 text-sm mb-8">Your account has been created. Welcome to Find Pharma!</p>
        } @else {
          <h1 class="text-2xl font-bold text-gray-800 mb-2">Logged in Successfully!</h1>
          <p class="text-gray-500 text-sm mb-8">Welcome back! You are now logged in to Find Pharma.</p>
        }

        <a
          routerLink="/login"
          (click)="logout()"
          class="inline-block text-sm text-blue-600 hover:underline"
        >
          Logout
        </a>
      </div>
    </div>
  `,
})
export class SuccessComponent {
  type = inject(ActivatedRoute).snapshot.queryParamMap.get('type') ?? 'login';
  private auth = inject(AuthService);

  logout() {
    this.auth.logout();
  }
}
