import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-owner-messages',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Messages</h2>

    <div *ngIf="messages.length === 0">
      No messages yet.
    </div>

    <div *ngFor="let msg of messages" class="message-box">
      <p><strong>From:</strong> {{ msg.sender?.name }}</p>
      <p>{{ msg.text }}</p>
      <hr />
    </div>
  `,
  styles: [`
    .message-box { border: 1px solid #ccc; padding: 10px; margin-bottom: 10px; border-radius: 5px; }
  `]
})
export class MessagesComponent implements OnInit {

  messages: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  async ngOnInit() {
    // 1. Safety check for SSR
    if (isPlatformBrowser(this.platformId)) {
      
      const storedUser = localStorage.getItem('user');
      const user = JSON.parse(storedUser || '{}');

      if (!user.id) {
        console.warn("Owner not logged in");
        return;
      }

      try {
        const res = await fetch(
          `http://localhost:5000/api/messages/owner/${user.id}`
        );

        if (!res.ok) throw new Error('Network response was not ok');
        
        this.messages = await res.json();
      } catch (error) {
        console.error("Fetch error:", error);
        // Only alert in the browser
        alert("Failed to load messages");
      }
    }
  }
}
//   async ngOnInit() {
//   if (isPlatformBrowser(this.platformId)) {
    
//     // 1. Use your specific key 'iduser'
//     const storedUser = localStorage.getItem('iduser'); 
    
//     // 2. Parse the string into an object
//     const user = JSON.parse(storedUser || '{}');

//     // 3. Extract the id (since your object has "id": "69a53...")
//     const ownerId = user.id;

//     if (!ownerId) {
//       console.warn("Owner ID not found in localStorage 'iduser'");
//       return;
//     }

//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/messages/owner/${ownerId}`
//       );

//       if (!res.ok) throw new Error('Network response was not ok');
      
//       this.messages = await res.json();
//     } catch (error) {
//       console.error("Fetch error:", error);
//       alert("Failed to load messages");
//     }
//   }
// }
// }



































// // import { Component, OnInit } from '@angular/core';
// // import { MessageService } from '../../../services/message.service';
// // import { OwnerService } from '../../../services/owner.service';

// // import { CommonModule } from '@angular/common';

// // @Component({
// //   selector: 'app-owner-messages',
// //   templateUrl: './messages.component.html',
// //    imports: [CommonModule]
// // })
// // export class MessagesComponent implements OnInit {

// //   messages: any[] = [];

// //   constructor(
// //     private messageService: MessageService,
// //     private ownerService: OwnerService
// //   ) {}

// //   // ngOnInit(): void {
// //   //   const ownerId = this.ownerService.getOwnerId();

// //   //   if (ownerId) {
// //   //     this.messageService.getOwnerMessages(ownerId)
// //   //       .subscribe(res => {
// //   //         this.messages = res;
// //   //       });
// //   //   }
// //   // }
// //   owner: any;

// // ngOnInit() {
// //   this.owner = JSON.parse(localStorage.getItem('owner') || '{}');

// //   const ownerId = this.owner?.id;

// //   if (ownerId) {
// //     this.messageService.getOwnerMessages(ownerId)
// //         .subscribe(res => {
// //           this.messages = res;
// //         });
// //   }
// // }
// // }