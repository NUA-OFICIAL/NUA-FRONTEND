import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  imports: [FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  open = false;
  loginOpen = false;

  email = '';
  password = '';
  mantenerSesion = false;

  toggleMenu(): void {
    this.open = !this.open;
  }

  cerrarMenu(): void {
    this.open = false;
  }

  login(): void {
    this.loginOpen = true;
    this.open = false;
  }

  cerrarLogin(): void {
    this.loginOpen = false;
  }

  evitarCierre(event: MouseEvent): void {
    event.stopPropagation();
  }

  iniciarSesion(): void {
    console.log({
      email: this.email,
      password: this.password,
      mantenerSesion: this.mantenerSesion
    });

  }
}
