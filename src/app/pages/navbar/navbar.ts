import { Router, RouterModule } from '@angular/router';
import { AuthService } from './../auth-service';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule,FormsModule,CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  user: any;

  constructor(private AuthService: AuthService ,private router:Router) {}

  ngOnInit() {
    this.user = this.AuthService.getUser(); // <-- ใช้งานได้แล้ว
  }

   logout() {
    this.AuthService.logout();
    this.router.navigate(['login']);

  }

}
