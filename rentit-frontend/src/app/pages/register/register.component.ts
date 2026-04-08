import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  phone = '';
  isLoading = false;
  role = '';


selectRole(selectedRole: string) {
  this.role = selectedRole;
}
  

  constructor(private router: Router) {}

  async onRegister(event: Event) {
    event.preventDefault();

    // Basic validation
    if (!this.name || !this.email || !this.password || !this.phone) {
      alert('All fields are required');
      return;
    }

    try {
      this.isLoading = true;

      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: this.name,
          email: this.email,
          password: this.password,
          phone: this.phone,  
          role: this.role
          
        })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || 'Registration failed');
        return;
      }

      alert('Registration successful! Please login.');

      // Clear form
      this.name = '';
      this.email = '';
      this.password = '';
      this.phone = '';
      // Redirect to login page
      this.router.navigate(['/login']);

    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');


      
    } finally {
      this.isLoading = false;
    }
  }
}
