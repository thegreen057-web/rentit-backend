import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-owner-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class OwnerDashboardComponent implements OnInit {

  user: any;
  requests: any[] = [];
  socket: any;

  constructor(private router: Router) {}

  async ngOnInit() {
    const storedUser = localStorage.getItem('user');
    this.user = storedUser ? JSON.parse(storedUser) : null;

    if (!this.user) {
      this.router.navigate(['/login']);
      return;
    }

    await this.loadRequests();

    // connect to socket and listen for incoming requests
    this.connectSockets();
  }

  async updateStatus(requestId: string, status: string) {
    // normalize accepted -> approved to match backend enum
    const normalized = status === 'accepted' ? 'approved' : status;

    const res = await fetch(`http://localhost:5000/api/requests/${requestId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: normalized })
    });

    const updated = await res.json();
    this.requests = this.requests.map(r => (r._id === requestId ? updated : r));
  }

  private connectSockets() {
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const { io } = require('socket.io-client');
      this.socket = io('http://localhost:5000');
      this.socket.on('connect', () => {
        this.socket.emit('register', this.user.id);
      });

      this.socket.on('newRequest', (payload: any) => {
        // refresh request list so populated fields are present
        this.loadRequests();
      });
    } catch (e) {
      console.warn('Socket.io client not available', e);
    }
  }

  private async loadRequests() {
    const res = await fetch(`http://localhost:5000/api/requests/owner/${this.user.id}`);
    this.requests = await res.json();
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}