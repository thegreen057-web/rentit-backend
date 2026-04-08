import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SendMessageComponent } from '../tenant/home/send-message/send-message.component';
// @Component({
//   selector: 'app-messages',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './messages.component.html'
// })

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [
    CommonModule,
    SendMessageComponent   // 👈 ADD THIS
  ],
  templateUrl: './messages.component.html',
})
export class MessagesComponent implements OnInit {
    propertyId: string = '';
  user: any;
  messages: any[] = [];
  text = '';
  // selectedRecipient: any = null;
  //added
  selectedRecipient: string = '';
selectUser(id: string) {
    this.selectedRecipient = id;
  }

  async ngOnInit() {
    const storedUser = localStorage.getItem('user');
    this.user = storedUser ? JSON.parse(storedUser) : null;
    if (!this.user) return;

    await this.loadMessages();
  }


  async loadMessages() {
    const res = await fetch(`http://localhost:5000/api/messages/user/${this.user.id}`);
    this.messages = await res.json();
  }
  

  async sendMessage() {
    
    // if (!this.selectedRecipient || !this.text) return;
console.log("Sender:", this.user.id);
console.log("Receiver:", this.selectedRecipient);
console.log("Selected recipient:", this.selectedRecipient);
    await fetch('http://localhost:5000/api/messages/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // body: JSON.stringify({ senderId: this.user.id, receiverId: this.selectedRecipient, text: this.text })
      body: JSON.stringify({
  senderId: this.user.id,
  receiverId: this.selectedRecipient,
  propertyId: this.propertyId,   // if needed
  message: this.text
})
    });

    this.text = '';
    await this.loadMessages();
  }
}
//added