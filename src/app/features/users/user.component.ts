import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.services';
import { User } from '../../shared/models/user.model';
import { toSignal } from '@angular/core/rxjs-interop';

//material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
  ],
})
export class UserComponent implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);

  users = this.userService.users;
  editing = signal<User | null>(null);

  displayedColumns = ['id', 'name', 'email', 'actions'];

  userForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
  });

  isEditing = computed(() => this.editing() !== null);

  ngOnInit() {
    this.userService.getUsers();
  }

  onSubmit() {
    if (this.userForm.invalid) return;

    if (this.isEditing()) {
      this.userService.updateUser({
        ...(this.userForm.value as User),
        id: this.editing()!.id,
      });
    } else {
      this.userService.addUser(this.userForm.value as User);
    }
  }

  edit(user: User) {
    this.editing.set(user);
    this.userForm.patchValue(user);
  }

  delete(id: number) {
    this.userService.deleteUser(id);
  }

  cancel() {
    this.editing.set(null);
    this.userForm.reset();
  }
}
