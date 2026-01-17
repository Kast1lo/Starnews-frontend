import { Component, signal } from '@angular/core';
import { FormField, email, form, maxLength, minLength, required, pattern, Field } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { FocusTrapModule } from 'primeng/focustrap';

import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RegisterRequest } from '../../../interfaces/auth-interfaces/register-request.model';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, ReactiveFormsModule, RouterLink, ButtonModule, FloatLabelModule, FocusTrapModule, IconFieldModule, InputIconModule, InputTextModule, PasswordModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  registerForm: FormGroup;
  email: string = '';
  password: string = '';
  username: string = '';
  constructor(private fb: FormBuilder,
        public authService: AuthService
  ) {
    this.registerForm = this.fb.group({
        email: ['', [
            Validators.required,
            Validators.email,
            Validators.minLength(5),
            Validators.maxLength(50),
            Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
        ]],
        password: ['', [
            Validators.required,
            Validators.minLength(8),
            Validators.maxLength(50),
            Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
        ]],
        username: ['', [
            Validators.required,
            Validators.maxLength(50),
        ]]
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const data: RegisterRequest = this.registerForm.value;
    this.authService.register(data).subscribe();
  }
}
