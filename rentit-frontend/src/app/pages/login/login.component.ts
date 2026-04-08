import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private router: Router) {}

async onLogin(event: Event) {
  event.preventDefault();

  const res = await fetch('http://localhost:5000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: this.email,
      password: this.password
    })
  });

  const data = await res.json();
  console.log("Login response:", data);

  if (!res.ok) {

    // user not registered
    if (data.message === "User not found") {
      alert("You are not registered. Please register first.");
      this.router.navigate(['/register']);
      return;
    }

    // wrong password
    if (data.message === "Invalid credentials") {
      alert("Wrong password");
      return;
    }

    alert(data.message);
    return;
  }

  // LOGIN SUCCESS
  localStorage.setItem('user', JSON.stringify(data.user));

  if (data.user.role === 'tenant') {
    this.router.navigate(['/tenant-dashboard']);
  } 
  else if (data.user.role === 'owner') {
    this.router.navigate(['/owner/dashboard']);
  }
}
}
