import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  nombre = '';
  email = '';
  password = '';
  errorMsg = '';

  constructor(private usuarioService: UsuarioService, private router: Router) {}

  register() {
    this.usuarioService.register({ nombre: this.nombre, email: this.email, password: this.password }).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        this.router.navigate(['/items']);
      },
      error: (err) => {
        this.errorMsg = err.error.message || 'Error en el registro';
      }
    });
  }
}
