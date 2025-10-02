import { Component, HostListener, OnInit } from '@angular/core';
import { Opcion } from '../security/opcion';
import { TokenService } from '../security/token.service';
import { Router, RouterLink } from '@angular/router';
import { AppMaterialModule } from '../app.material.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [AppMaterialModule, FormsModule, CommonModule, RouterLink],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  isMenuOpen = true;
  isMobile = false;
  gestionUsuario : Opcion[] = [];
  nombreUsuario = "";

  constructor(private tokenService: TokenService,private router: Router) {
    console.log("MenuComponent >>> constructor >>> " + this.tokenService.getToken());
  }

  ngOnInit() {
    this.checkScreenSize(); 
    console.log("MenuComponent >>> ngOnInit >>> ");

    // Solo obtener datos del usuario, sin validar token
    this.gestionUsuario = this.tokenService.getOpciones().filter(x => x.tipo === 1);
    this.nombreUsuario = this.tokenService.getUserNameComplete() || '';
  }

  @HostListener('window:resize', [])
  checkScreenSize() {
    this.isMobile = window.innerWidth < 768;
    if (this.isMobile) {
      // Si se pasa a móvil, siempre cerrar el menú
      this.isMenuOpen = false;
    } else {
      // Si se pasa a escritorio, siempre abrir el menú
      this.isMenuOpen = true;
    }
  }

  onLogOut(): void {
    this.tokenService.logOut();
    // Redirigir a login después del logout
    this.router.navigate(['/login']);
  }

  toggleMenu() {
    if (this.isMobile) {
      this.isMenuOpen = !this.isMenuOpen;
    }
  }

  closeMenu(event: Event) {
    if (this.isMobile && this.isMenuOpen) {
      this.isMenuOpen = false;
    }
  }

}