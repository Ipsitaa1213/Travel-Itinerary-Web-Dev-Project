import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

interface User {
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly USERS_KEY = 'users';
  private readonly AUTH_KEY = 'isAuthenticated';
  private readonly USER_KEY = 'currentUser';
  private authStateSubject = new BehaviorSubject<boolean>(false);
  authState$ = this.authStateSubject.asObservable();
  private isBrowser: boolean;
  private currentUser: User | null = null;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    // Initialize auth state and user from localStorage
    if (this.isBrowser) {
      const isAuthenticated = this.getLocalStorage(this.AUTH_KEY) === 'true';
      this.authStateSubject.next(isAuthenticated);
      const savedUser = this.getLocalStorage(this.USER_KEY);
      if (savedUser) {
        this.currentUser = JSON.parse(savedUser);
      }
    }
  }

  private getLocalStorage(key: string): string | null {
    return this.isBrowser ? localStorage.getItem(key) : null;
  }

  private setLocalStorage(key: string, value: string): void {
    if (this.isBrowser) {
      localStorage.setItem(key, value);
    }
  }

  private removeLocalStorage(key: string): void {
    if (this.isBrowser) {
      localStorage.removeItem(key);
    }
  }

  registerUser(user: User): boolean {
    const users = this.getUsers();
    if (users.find(u => u.email === user.email)) {
      return false; // User already exists
    }
    users.push(user);
    this.setLocalStorage(this.USERS_KEY, JSON.stringify(users));
    return true;
  }

  login(email: string, password: string): boolean {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUser = user;
      this.setLocalStorage(this.AUTH_KEY, 'true');
      this.setLocalStorage(this.USER_KEY, JSON.stringify(user));
      this.authStateSubject.next(true);
      return true;
    }
    return false;
  }

  logout(): Observable<void> {
    this.removeLocalStorage(this.AUTH_KEY);
    this.removeLocalStorage(this.USER_KEY);
    this.currentUser = null;
    this.authStateSubject.next(false);
    return of(void 0);
  }

  isAuthenticated(): boolean {
    return this.getLocalStorage(this.AUTH_KEY) === 'true';
  }

  getCurrentUser(): User | null {
    if (!this.currentUser && this.isBrowser) {
      try {
        const savedUser = this.getLocalStorage(this.USER_KEY);
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          // Validate that the parsed data has the required email and password fields
          if (parsedUser && typeof parsedUser === 'object' && 'email' in parsedUser && 'password' in parsedUser) {
            this.currentUser = parsedUser;
          } else {
            this.currentUser = null;
          }
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        this.currentUser = null;
      }
    }
    return this.currentUser;
  }

  private getUsers(): User[] {
    const users = this.getLocalStorage(this.USERS_KEY);
    return users ? JSON.parse(users) : [];
  }
} 