import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  mensajeError = signal('');

  constructor(private authService: AuthService, private router: Router) {}

  iniciarSesion(): void {
    const exito = this.authService.login(this.email.trim(), this.password);

    if (exito) {
      this.mensajeError.set('');
      this.router.navigate(['/']);
    } else {
      this.mensajeError.set('Credenciales incorrectas. Probá con admin@tienda.com / 123456');
    }
  }
}