import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
  // Using a Signal to manage local login state
  private isLoggedInSignal = signal<boolean>(false);

  isLoggedIn() {
    return this.isLoggedInSignal();
  }

  login() {
    this.isLoggedInSignal.set(true);
  }

  logout() {
    this.isLoggedInSignal.set(false);
  }
}
