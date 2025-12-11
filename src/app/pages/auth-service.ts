import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private apiURL = 'http://localhost:8000/api';

  constructor(private http: HttpClient,private router:Router) {}

    register(payload: { name: string; email: string; password: string; }): Observable<any> {
    return this.http.post<any>(`${this.apiURL}/register`, payload);
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiURL}/login`, credentials).pipe(
        tap((response: any) => {

          // เก็บ token
          localStorage.setItem('token', response.token);

          // เก็บ user ทั้ง object (เผื่อใช้ในอนาคต)
          localStorage.setItem('user', JSON.stringify(response.user));

          // เก็บ user_id แบบแยกชัดเจน
          if (response.user?.id) {
            localStorage.setItem('user_id', response.user.id.toString());
          }

        })
      );
    }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/']);
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

}
