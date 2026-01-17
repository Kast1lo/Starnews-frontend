import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { FocusTrapModule } from 'primeng/focustrap';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, FloatLabelModule, InputTextModule, InputIconModule, IconFieldModule, PasswordModule, ButtonModule, FocusTrapModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
    formAuth : FormGroup;
    email: string = '';
    password: string = '';
  constructor(
    private fb: FormBuilder,
    public authService: AuthService
  ) {
    this.formAuth = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  onSubmit() {
    if (this.formAuth.invalid) {
      this.formAuth.markAllAsTouched();
      return;
    }

    const credentials = this.formAuth.value;
    this.authService.login(credentials).subscribe();
  }
}
