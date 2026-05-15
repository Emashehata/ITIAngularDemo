// auth.service.ts
import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface RegisteredUser {
  id: number;
  name: string;
  address: { city: string; street: string };
  password: string;
  referral: string;
  referralOther?: string;
  createdAt: Date;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
   isLoggedIn = signal<boolean>(false);

  private users: RegisteredUser[] = [
    {
      id: 1,
      name: 'AdminUser',
      address: { city: 'New York', street: '5th Ave' },
      password: 'admin123',
      referral: 'social',
      createdAt: new Date('2024-01-01'),
    },
    {
      id: 2,
      name: 'JohnDoe',
      address: { city: 'London', street: 'Baker St' },
      password: 'john123',
      referral: 'friends',
      createdAt: new Date('2024-01-02'),
    },
  ];

  constructor(private router: Router) {}

  isNameTaken(name: string): boolean {
    return this.users.some(
      (u) => u.name.toLowerCase() === name.toLowerCase()
    );
  }


  signup(data: {
    name: string;
    address: { city: string; street: string };
    password: string;
    referral: string;
    referralOther?: string;
  }): { success: boolean; message: string } {
    if (this.isNameTaken(data.name)) {
      return { success: false, message: 'Username already taken! Please choose another.' };
    }

    const newUser: RegisteredUser = {
      id: this.users.length + 1,
      name: data.name,
      address: data.address,
      password: data.password,
      referral: data.referral,
      referralOther: data.referralOther,
      createdAt: new Date(),
    };

    this.users.push(newUser);
    console.log('Registered:', newUser);
    this.router.navigate(['/products']);
    return { success: true, message: 'Account created successfully!' };
  }


login(name: string, password: string): { success: boolean; message: string } {
  const user = this.users.find(u => u.name === name && u.password === password);

  if (user) {
    this.isLoggedIn.set(true);  // ← set signal
    return { success: true, message: 'Login successful!' };
  }

  this.router.navigate(['/register']);
  return { success: false, message: 'Invalid username or password!' };
}

logout(): void {
  this.isLoggedIn.set(false);
  this.router.navigate(['/login']);
}
}
