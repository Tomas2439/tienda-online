import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'tienda_token';

  // Signal reactivo: lee si ya había un token guardado en localStorage
  estaAutenticado = signal<boolean>(this.tieneToken());

  constructor(private router: Router) {}

  private tieneToken(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  login(email: string, password: string): boolean {
    // Credenciales de prueba (simulando validación del backend)
    if (email === 'admin@tienda.com' && password === '123456') {
      const tokenSimulado = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.token_tienda_online';
      localStorage.setItem(this.TOKEN_KEY, tokenSimulado);
      this.estaAutenticado.set(true);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.estaAutenticado.set(false);
    this.router.navigate(['/login']);
  }
}