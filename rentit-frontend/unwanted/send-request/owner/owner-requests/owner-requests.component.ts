import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RequestService } from '../../../services/request.service';

@Component({
  selector: 'app-owner-requests',
  templateUrl: './owner-requests.component.html',
  styleUrls: ['./owner-requests.component.css'],
  imports: [CommonModule]
})
export class OwnerRequestsComponent implements OnInit {

  requests: any[] = [];

  constructor(private requestService: RequestService) {}

  ngOnInit() {
    const ownerId = localStorage.getItem('userId');
    this.loadRequests(ownerId!);
  }

  loadRequests(ownerId: string) {
    this.requestService.getOwnerRequests(ownerId).subscribe({
      next: (data: any) => this.requests = data,
      error: (err: any) => console.error(err)
    });
  }

  updateStatus(id: string, status: string) {
    this.requestService.updateStatus(id, status).subscribe({
      next: () => {
        this.requests = this.requests.map(r =>
          r._id === id ? { ...r, status } : r
        );
      },
      error: (err: any) => console.error(err)
    });
  }
}