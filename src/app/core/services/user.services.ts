import { HttpClient } from '@angular/common/http';
import { User } from '../../shared/models/user.model';
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'http://localhost:3000/users';

  users = signal<User[]>([]);

  constructor(private http: HttpClient) {}

  getUsers() {
    this.http.get<User[]>(this.apiUrl).subscribe((users) => {
      this.users.set(users);
    });
  }

  addUser(user: User) {
    this.http.post<User>(this.apiUrl, user).subscribe((newUser) => {
      this.users.update((users) => [...users, newUser]);
    });
  }

  updateUser(user: User) {
    this.http
      .put<User>(`${this.apiUrl}/${user.id}`, user)
      .subscribe((updatedUser) => {
        this.users.update((users) =>
          users.map((u) => (u.id === updatedUser.id ? updatedUser : u)),
        );
      });
  }

  deleteUser(userId: number) {
    this.http.delete(`${this.apiUrl}/${userId}`).subscribe(() => {
      this.users.update((users) => users.filter((u) => u.id !== userId));
    });
  }
}
