import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role?: string;
}

interface Property {
  _id: string;
  title: string;
  location: string;
  rent: number;
  owner: User;
  images?: string[];
  currentImageIndex?: number;
  offerPrice?: number;
  alreadyInterested?: boolean;

  status?: 'Pending' | 'Accepted' | 'Rejected'; // optional string status
 
}

interface InterestPayload {
  tenantId: string;
  tenantName: string;
  tenantPhone: string;
  offerPrice: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatIconModule,
    MatBadgeModule,
    MatButtonModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class TenantDashboardComponent implements OnInit {

  user: User | null = null;
  requests: any[] = [];
  requestCount = 0;
  properties: Property[] = [];
  interestedProperties: Property[] = [];
  selectedProperty: Property | null = null;
  showProfilePopup = false;
  showPropertyPopup = false;
  totalOffers = 0;
acceptedOffers = 0;

calculateStats(){

this.totalOffers = this.interestedProperties.filter(
p => p.offerPrice
).length;

this.acceptedOffers = this.interestedProperties.filter(
p => p.status === 'Accepted'
).length;

}
  socket: any;

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  async ngOnInit() {
    // Only run in browser
    if (isPlatformBrowser(this.platformId)) {
      const storedUser = localStorage.getItem('user');
      this.user = storedUser ? JSON.parse(storedUser) : null;

      if (!this.user) {
        this.router.navigate(['/login']);
        return;
      }

      // Fetch tenant requests
      const res = await fetch(
        `http://localhost:5000/api/requests/tenant/${this.user.id}`
      );
      const data = await res.json();
      this.requests = data;
      this.requestCount = data.length;

      // Load tenant's interested properties
      await this.loadInterestedProperties();

      this.connectSockets();
    }
  }

  private connectSockets() {
    try {
      const { io } = require('socket.io-client');
      this.socket = io('http://localhost:5000');

      this.socket.on('connect', () => {
        this.socket.emit('register', this.user?.id);
      });

      this.socket.on('newRequest', () => {
        this.requestCount++;
      });

      this.socket.on('newMessage', (payload: any) => {
        console.log('newMessage', payload);
      });

    } catch (e) {
      console.warn('Socket.io client not available', e);
    }
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('user');
    }
    this.router.navigate(['/landing']);
  }

  openProfile() {
    this.showProfilePopup = true;
  }

  closeProfile() {
    this.showProfilePopup = false;
  }
async loadInterestedProperties() {

if (!this.user) return;

const res = await fetch(
`http://localhost:5000/api/properties/tenant/${this.user.id}/interests`
);

const data = await res.json();

this.interestedProperties = data.map((p:any)=>{

const interest = p.interestedTenants.find(
(t:any)=> t.tenantId.toString() === this.user?.id
);

return{
...p,
offerPrice: interest?.offerPrice || 0,
status: interest?.status || "Pending",
currentImageIndex: 0
};

});

this.calculateStats();
}
  
// async loadInterestedProperties() {

// if (!this.user) return;

// const res = await fetch(
// `http://localhost:5000/api/properties/tenant/${this.user.id}/interests`
// );

// const data = await res.json();

// this.interestedProperties = data.map((p:any)=>{

// const interest = p.interestedTenants.find(
// (t:any)=> t.tenantId === this.user?.id
// );

// return{
// ...p,
// offerPrice: interest?.offerPrice,
// status: interest?.status || "Pending"
// };

// });
// this.interestedProperties = data;
// this.calculateStats();
// }
  

  sendInterest(property: Property) {
    if (!this.user) return;

    const payload: InterestPayload = {
      tenantId: this.user.id,
      tenantName: this.user.name,
      tenantPhone: this.user.phone,
      offerPrice: property.offerPrice || 0
    };

    this.http.post(`http://localhost:5000/api/properties/${property._id}/interest`, payload)
      .subscribe((res: any) => {
        alert("Interest sent to owner!");
        property.alreadyInterested = true;
        this.loadInterestedProperties(); // refresh interested list
         property.status = 'Pending';
      });
  }


sendOffer(property: Property) {

this.http.post(
`http://localhost:5000/api/properties/${property._id}/interest`,
{
tenantId: this.user?.id,
tenantName: this.user?.name,
tenantPhone: this.user?.phone,
offerPrice: property.offerPrice
}
).subscribe(()=>{

alert("Offer sent successfully");

property.status = "Pending";   // show immediately
this.loadInterestedProperties();  // refresh data from DB

});

}


  viewPropertyDetails(property: Property) {
    const user = localStorage.getItem("user");
    if (!user) {
      alert("Please login first to view property details");
      this.router.navigate(['/login']);
      return;
    }
    this.selectedProperty = property;
  }

  backToListing() {
    this.selectedProperty = null;
  }

  openPropertyPopup() {
    this.showPropertyPopup = true;
  }

  closePropertyPopup() {
    this.showPropertyPopup = false;
  }

  nextImage(property: Property) {
    if (!property.images || property.images.length === 0) return;
    property.currentImageIndex = 
      (property.currentImageIndex! + 1) % property.images.length;
  }

  prevImage(property: Property) {
    if (!property.images || property.images.length === 0) return;
    property.currentImageIndex =
      (property.currentImageIndex! - 1 + property.images.length) % property.images.length;
  }
  
}