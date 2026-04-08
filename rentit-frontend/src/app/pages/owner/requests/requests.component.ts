
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-owner-requests',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Owner Requests</h2>
    <p>Requests will appear here</p>
    <div *ngFor="let req of requests">
       {{ req | json }}
    </div>
  `
})
export class RequestsComponent implements OnInit {

  requests: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  async ngOnInit() {
    // 1. Check if we are in the browser before touching localStorage
    if (isPlatformBrowser(this.platformId)) {
      
      const userData = localStorage.getItem('user');
      const user = JSON.parse(userData || '{}');

      // 2. Only fetch if we actually found a user ID
      if (user && user.id) {
        try {
          const res = await fetch(
            `http://localhost:5000/api/requests/owner/${user.id}`
          );
          this.requests = await res.json();
        } catch (error) {
          console.error('Failed to fetch requests:', error);
        }
      }
    }
  }
}





// import { Component, OnInit } from '@angular/core';
// import { RequestService } from '../../../services/request.service';
// import { OwnerService } from '../../../services/owner.service';
// import { CommonModule } from '@angular/common';
// @Component({
//   selector: 'app-owner-requests',
//   templateUrl: './requests.component.html',
//   imports: [CommonModule]
// })
// export class RequestsComponent implements OnInit {

//   requests: any[] = [];
//   owner: any;
//   constructor(
//     private requestService: RequestService,
//     private ownerService: OwnerService
//   ) {}

//   // ngOnInit(): void {
//   //   const ownerId = this.ownerService.getOwnerId();

//   //   if (ownerId) {
//   //     this.requestService.getOwnerRequests(ownerId)
//   //       .subscribe(res => {
//   //         this.requests = res;
//   //       });
//   //   }
//   // }
//   ngOnInit() {
//   this.owner = JSON.parse(localStorage.getItem('user') || '{}');

//   const ownerId = this.owner?._id;

//   if (ownerId) {
//    this.requestService.getOwnerRequests(ownerId)
//         .subscribe(res => {
//           this.requests = res;
//         });
//   }
// }
// }