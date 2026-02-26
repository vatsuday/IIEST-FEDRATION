import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './navbar.html',
    styles: [`
    .navbar {
      border-bottom: 1px solid rgba(226, 232, 240, 0.5);
    }
  `]
})
export class NavbarComponent implements OnInit {
    isLoggedIn = false;

    constructor(private authService: AuthService, private router: Router) { }

    ngOnInit(): void {
        this.authService.currentUser$.subscribe(user => {
            this.isLoggedIn = !!user;
        });
    }

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}
