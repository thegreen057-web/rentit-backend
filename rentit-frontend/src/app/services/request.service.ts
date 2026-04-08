// src/app/services/request.service.ts

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class RequestService {

  private baseUrl = 'http://localhost:5000/api/requests';

  constructor(private http: HttpClient) {}
  getOwnerRequests(ownerId: string): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/owner/${ownerId}`);
}

  
  // ✅ Send Request
  sendRequest(data: any) {
    return this.http.post(`${this.baseUrl}/send`, data);
  }

  // ✅ Tenant Requests
  getTenantRequests(tenantId: string) {
    return this.http.get(`${this.baseUrl}/tenant/${tenantId}`);
  }

  // ✅ Owner Requests
  // getOwnerRequests(ownerId: string) {
  //   return this.http.get(`${this.baseUrl}/owner/${ownerId}`);
  // }

  // ✅ Update Status
  updateStatus(id: string, status: string) {
    return this.http.put(`${this.baseUrl}/${id}/status`, { status });
  }

  // ✅ Unread Count (Owner)
  getOwnerUnread(ownerId: string) {
    return this.http.get(`${this.baseUrl}/unread/owner/${ownerId}`);
  }

  // ✅ Mark Seen (Owner)
  markOwnerSeen(ownerId: string) {
    return this.http.put(`${this.baseUrl}/mark-seen-owner/${ownerId}`, {});
  }

}



