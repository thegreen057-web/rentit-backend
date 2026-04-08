import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './requests.component.html'
})
export class RequestsComponent implements OnInit {
  user: any;
  requests: any[] = [];

  constructor(private router: Router) {}

  async ngOnInit() {
    const storedUser = localStorage.getItem('user');
    this.user = storedUser ? JSON.parse(storedUser) : null;

    if (!this.user) {
      this.router.navigate(['/login']);
      return;
    }

    await this.loadRequests();
    // if owner, mark requests as seen so badge clears
    if (this.user?.role === 'owner') {
      try {
        await fetch(`http://localhost:5000/api/requests/mark-seen-owner/${this.user.id}`, { method: 'PUT' });
      } catch (e) { console.warn(e); }
    } else {
      try {
        await fetch(`http://localhost:5000/api/requests/mark-seen-tenant/${this.user.id}`, { method: 'PUT' });
      } catch (e) { console.warn(e); }
    }
  }

  async loadRequests() {
    try {
      const url = this.user.role === 'owner'
        ? `http://localhost:5000/api/requests/owner/${this.user.id}`
        : `http://localhost:5000/api/requests/tenant/${this.user.id}`;

      const res = await fetch(url);
      this.requests = await res.json();
    } catch (e) {
      console.error(e);
    }
  }

  async updateStatus(requestId: string, status: string) {
    await fetch(`http://localhost:5000/api/requests/${requestId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });

    this.requests = this.requests.map(r => r._id === requestId ? { ...r, status } : r);
  }
}
