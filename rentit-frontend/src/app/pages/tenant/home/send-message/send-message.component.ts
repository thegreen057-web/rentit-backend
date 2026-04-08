// // src/app/pages/tenant/send-message/send-message.component.ts
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ActivatedRoute } from '@angular/router';
// @Component({
//   selector: 'app-send-message',
//   standalone: true,
//   templateUrl: './send-message.component.html',
//   styleUrls: ['./send-message.component.css'],
//   imports: [
//     CommonModule,
//     FormsModule
//   ],
// })
// export class SendMessageComponent implements OnInit {
//   messageText: string = '';
//   isSending: boolean = false;
//   draftSaved: boolean = false;
//   constructor(private route: ActivatedRoute) {}
// ownerId: string = '';
//   // ngOnInit() {
//   //   const savedDraft = localStorage.getItem('rentit_draft');
//   //   if (savedDraft) {
//   //     this.messageText = savedDraft;
//   //     this.ownerId = this.route.snapshot.queryParamMap.get('ownerId') || '';
//   //   }
//   // }
//   ngOnInit() {
//   // ALWAYS get ownerId
//   this.ownerId = this.route.snapshot.queryParamMap.get('ownerId') || '';
//   // THEN check draft
//   const savedDraft = localStorage.getItem('rentit_draft');
//   if (savedDraft) {
//     this.messageText = savedDraft;
//   }
// }
//   onTextChange() {
//     localStorage.setItem('rentit_draft', this.messageText);
//     this.draftSaved = true;
//   }
//   async sendMessage() {
//     if (!this.messageText.trim()) {
//       alert("Message is required");
//       return;
//     }
//     if (this.messageText.trim().length < 10) {
//       alert("Message is too short.");
//       return;
//     }
//     //added
//     if (!this.ownerId) {
//   alert("Owner ID missing");
//   this.isSending = false;
//   return;
// }
//     this.isSending = true;
//     const user = JSON.parse(localStorage.getItem('user') || '{}');
//     const messageData = {    
//       senderId: user.id,
//       receiverId: this.ownerId,   // ⚠️ Replace with real owner id
//       text: this.messageText.trim()  // ✅ FIXED: must be "text"
//     };
//     try {
//       const res = await fetch('http://localhost:5000/api/messages/send', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(messageData)
//       });
//       const data = await res.json();
//       alert(data.message || "Message sent successfully");
//       this.messageText = '';
//       localStorage.removeItem('rentit_draft');
//       this.draftSaved = false;
//     } catch (error) {
//       console.error(error);
//       alert("Failed to send message");
//     }
//     this.isSending = false;
//   }
//   sendMessageToOwner(property: any) {
//   this.router.navigate(['/send-message'], {
//     queryParams: { ownerId: property.owner }
//   });
// }
// }
// // import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
// // import { CommonModule, isPlatformBrowser } from '@angular/common'; 
// // import { FormsModule } from '@angular/forms';
// // import { ActivatedRoute } from '@angular/router';
// // @Component({
// //   selector: 'app-send-message',
// //   standalone: true,
// //   templateUrl: './send-message.component.html',
// //   styleUrls: ['./send-message.component.css'],
// //   imports: [CommonModule, FormsModule],
// // })
// // export class SendMessageComponent implements OnInit {
// //   messageText: string = '';
// //   isSending: boolean = false;
// //   draftSaved: boolean = false;
// //   ownerId: string = '';
// //   constructor(
// //     private route: ActivatedRoute,
// //     @Inject(PLATFORM_ID) private platformId: Object 
// //   ) {}
// //   ngOnInit() {
// //     this.ownerId = this.route.snapshot.queryParamMap.get('ownerId') || '';
// //     if (isPlatformBrowser(this.platformId)) {
// //       const savedDraft = localStorage.getItem('rentit_draft');
// //       if (savedDraft) {
// //         this.messageText = savedDraft;
// //       }
// //     }
// //   }
// //   onTextChange() {
// //     if (isPlatformBrowser(this.platformId)) {
// //       localStorage.setItem('rentit_draft', this.messageText);
// //       this.draftSaved = true;
// //     }
// //   }
// //   async sendMessage() {
// //     if (!this.messageText.trim()) {
// //       alert("Message is required");
// //       return;
// //     }

// //     this.isSending = true;

// //     let userId = '';
// //     if (isPlatformBrowser(this.platformId)) {
// //       // ✅ FIXED: Changed 'user' to 'iduser' to match your storage
// //       const storedData = localStorage.getItem('iduser'); 
// //       const user = JSON.parse(storedData || '{}');
// //       userId = user.id;
// //     }

// //     // ✅ Safety Check: Don't send if userId is missing
// //     if (!userId) {
// //       alert("Error: User session not found. Please log in again.");
// //       this.isSending = false;
// //       return;
// //     }

// //     const messageData = {
// //       senderId: userId,
// //       receiverId: this.ownerId,
// //       text: this.messageText.trim()
// //     };

// //     try {
// //       const res = await fetch('http://localhost:5000/api/messages/send', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(messageData)
// //       });

// //       const data = await res.json();
      
// //       if (res.ok) {
// //         alert("Message sent successfully");
// //         this.messageText = '';
// //         if (isPlatformBrowser(this.platformId)) {
// //           localStorage.removeItem('rentit_draft');
// //         }
// //         this.draftSaved = false;
// //       } else {
// //         // This will show you the exact error from your backend
// //         alert("Error: " + data.message);
// //       }

// //     } catch (error) {
// //       console.error(error);
// //       alert("Failed to send message");
// //     } finally {
// //       this.isSending = false;
// //     }
// //   }
// // }
// src/app/pages/tenant/send-message/send-message.component.ts

import { Component, OnInit ,Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';


@Component({
  
  selector: 'app-send-message',
  standalone: true,
  templateUrl: './send-message.component.html',
  styleUrls: ['./send-message.component.css'],
  imports: [CommonModule, FormsModule],
})
export class SendMessageComponent implements OnInit {
 @Input() ownerId: string = ''; 
  messageText: string = '';
  isSending: boolean = false;
  draftSaved: boolean = false;
  // ownerId: string = '';

  

//   ngOnInit() {
//     // ✅ Always get ownerId from URL
//     // this.ownerId = this.route.snapshot.queryParamMap.get('ownerId') || '';
//  if (!this.ownerId) {
//       this.ownerId = this.route.snapshot.queryParamMap.get('ownerId') || '';
//     }
//     // Optional: Debug check
//     console.log("Owner ID from URL:", this.ownerId);

//     // Load saved draft (if exists)
//     const savedDraft = localStorage.getItem('rentit_draft');
//     if (savedDraft) {
//       this.messageText = savedDraft;
//     }
//   }

// constructor(private route: ActivatedRoute) {}
//   //added
//   ngOnInit() {
//   this.route.queryParamMap.subscribe(params => {
//     this.ownerId = params.get('ownerId') || '';
//     console.log("FULL URL PARAMS:", params); // This will show you EVERYTHING in the URL
//     console.log("DETECTED OWNER ID:", this.ownerId);
//   });
//}
constructor(private route: ActivatedRoute) {}
ngOnInit() {
  this.route.queryParams.subscribe(params => {
    this.ownerId = params['ownerId'];
    console.log("Received ownerId:", this.ownerId);
  });
}




  onTextChange() {
    localStorage.setItem('rentit_draft', this.messageText);
    this.draftSaved = true;
  }

  async sendMessage() {

    if (!this.messageText.trim()) {
      alert("Message is required");
      return;
    }

    if (this.messageText.trim().length < 10) {
      alert("Message must be at least 10 characters.");
      return;
    }

    // if (!this.ownerId) {
    //   alert("Owner ID missing. Please go back and try again.");
    //   return;
    // }
    

    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      alert("User not logged in. Please login again.");
      return;
    }

    const user = JSON.parse(storedUser);

    if (!user.id) {
      alert("Invalid user session. Please login again.");
      return;
    }

    this.isSending = true;

    const messageData = {
      senderId: user.id,
      receiverId: this.ownerId,
      text: this.messageText.trim()
    };

    try {
      const res = await fetch('http://localhost:5000/api/messages/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageData)
      });

      const data = await res.json();

      if (res.ok) {
        alert("Message sent successfully!");
        this.messageText = '';
        localStorage.removeItem('rentit_draft');
        this.draftSaved = false;
      } else {
        alert("Error: " + data.message);
      }

    } catch (error) {
      console.error(error);
      alert("Failed to send message");
    }

    this.isSending = false;
  }
}




 