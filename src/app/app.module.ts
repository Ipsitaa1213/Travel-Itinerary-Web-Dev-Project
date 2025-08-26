import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';

// Define routes separately for better organization
const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  declarations: [
    // ... your components ...
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes, {
      useHash: false,  // Set to true if you need hash-based routing
      onSameUrlNavigation: 'reload',
      enableTracing: true  // For debugging only - remove in production
    })
  ],
  exports: [RouterModule],
  providers: [],
  bootstrap: [/* your bootstrap component */]
})
export class AppModule { } 