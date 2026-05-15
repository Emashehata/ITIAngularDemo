// register.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../../core/services/auth/auth.service';

// Cross-field validator: checks password === confirmedPassword
const passwordMatchValidator: ValidatorFn = (
  group: AbstractControl
): ValidationErrors | null => {
  const pass = group.get('password')?.value;
  const confirm = group.get('confirmedPassword')?.value;
  return pass && confirm && pass !== confirm
    ? { unMatchedPass: true }
    : null;
};

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
})
export class RegisterComponent implements OnInit {

  userRegister!: FormGroup;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.userRegister = new FormGroup(
      {
        name: new FormControl('', [
          Validators.required,
          Validators.pattern(/^[a-zA-Z]{3,}/), // at least 3 letters
        ]),

        address: new FormGroup({
          city: new FormControl('', Validators.required),
          street: new FormControl('', Validators.required),
        }),

        password: new FormControl('', [
          Validators.required,
          Validators.minLength(6),
        ]),

        confirmedPassword: new FormControl('', Validators.required),

        referral: new FormControl(''),

        referralother: new FormControl(''),
      },
      { validators: passwordMatchValidator } // group-level validator
    );
  }

  // ── Convenience getters (used in template) ──────────────────────────────
  get name()              { return this.userRegister.get('name'); }
  get password()          { return this.userRegister.get('password'); }
  get confirmedPassword() { return this.userRegister.get('confirmedPassword'); }
  get referral()          { return this.userRegister.get('referral'); }
  get referralother()     { return this.userRegister.get('referralother'); }

  // ── Called by (change) on radio buttons ─────────────────────────────────
  updateReferral(): void {
    // Clear the free-text field whenever the user switches away from "other"
    if (this.referral?.value !== 'other') {
      this.referralother?.reset();
    }
  }

  // ── Submit ───────────────────────────────────────────────────────────────
  onSubmit(): void {
    if (this.userRegister.invalid) return;

    const { name, address, password, referral, referralother } =
      this.userRegister.value;

    const result = this.authService.signup({
      name,
      address,
      password,
      referral,
      referralOther: referralother,
    });

    if (!result.success) {
      alert(result.message);  
    }
  }
}
