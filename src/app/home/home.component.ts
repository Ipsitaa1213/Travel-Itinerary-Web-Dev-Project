import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
declare var bootstrap: any;

interface User {
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string;
  password: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [RouterModule, CommonModule]
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChild('profileBtn') profileBtn!: ElementRef;
  private dropdown: any;
  isLoggedIn = false;
  user: User | null = null;
  isDropdownOpen = false;

  constructor(private authService: AuthService, private router: Router) {
    this.user = this.authService.getCurrentUser();
  }

  ngOnInit() {
    // Set initial state
    this.isLoggedIn = this.authService.isAuthenticated();
    this.user = this.authService.getCurrentUser();  // Get initial user
    
    // Subscribe to auth state changes
    this.authService.authState$.subscribe(
      (isLoggedIn: boolean) => {
        this.isLoggedIn = isLoggedIn;
        if (isLoggedIn) {
          this.user = this.authService.getCurrentUser();
        } else {
          this.user = null;
        }
      }
    );
  }

  ngAfterViewInit() {
    this.dropdown = new bootstrap.Dropdown(this.profileBtn.nativeElement);
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
//changes ..............
isBookingVisible = false;
isPaymentSuccessful = false;
selectedPackage: { title: string; description: string; price: number } | null = null;

openBookingModal(title: string, description: string, price: number) {
  this.selectedPackage = { title, description, price };
  this.isBookingVisible = true;
}

closeBookingModal() {
    this.isBookingVisible = false;
  }

completeBooking() {
  this.isBookingVisible = false;
  this.isPaymentSuccessful = true;
}

closePaymentModal() {
  this.isPaymentSuccessful = false;
}

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
//.........
  get userInitial(): string {
    const firstName = this.authService.getCurrentUser()?.firstName;
    const lastName = this.authService.getCurrentUser()?.lastName;
    return firstName ? firstName.charAt(0).toUpperCase()+ lastName?.charAt(0).toUpperCase() || '' : 'U';
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }
}
