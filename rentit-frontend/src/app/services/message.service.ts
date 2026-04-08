// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class MessageService {

//   private baseUrl = 'http://localhost:5000/api/messages';

//   constructor(private http: HttpClient) {}

//   getOwnerMessages(ownerId: string): Observable<any> {
//     return this.http.get(`${this.baseUrl}/owner/${ownerId}`);
//   }
// }