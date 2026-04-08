// import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
// import { CommonModule, isPlatformBrowser } from '@angular/common';
// import { Router ,RouterModule} from '@angular/router';

// interface Property {
//   _id?: string;
//   title: string;
//   description: string;
//   location: string;
//   rent: number;
//   bedrooms: number;
//   bathrooms: number;
//   owner: { _id: string; name: string; email: string };
//   images: string[];
//   amenities: string[];
//    currentImage?: number;
//    interestedTenants?: {
//     tenantId: string;
//     name: string;
//     phone: string;
//   }[];
// }

// @Component({
//   selector: 'app-my-properties',
//   standalone: true,
//   imports: [CommonModule,RouterModule],
//   styleUrls: ['./my-properties.component.css'],
//   template: `

//   <div class="properties-container">
//   <h2>My Properties</h2>

//   <div *ngIf="properties.length === 0" class="no-properties">
//     <p>No properties added yet.</p>
//   </div>

//   <div class="properties-grid">
//     <div *ngFor="let property of properties" class="property-card">
      


//      <div class="property-image" *ngIf="property.images && property.images.length">
//   <img [src]="property.images[currentImageIndex[property._id] || 0]" alt="{{property.title}}">

//   <!-- Image counter -->
//   <div class="image-counter">
//     {{ (currentImageIndex[property._id] || 0) + 1 }} / {{ property.images.length }}
//   </div>

//   <!-- Navigation arrows -->
//   <button class="prev-arrow" (click)="prevImage(property)">‹</button>
//   <button class="next-arrow" (click)="nextImage(property)">›</button>
// </div>



//       <div class="property-content">
//         <h3>{{ property.title }}</h3>
//         <p class="location-rent">{{ property.location }} - ₹{{ property.rent }} / month</p>
//         <p class="description">{{ property.description }}</p>
//         <p class="details">
//           🛏 {{ property.bedrooms }} | 🛁 {{ property.bathrooms }}
//         </p>
//         <p class="owner">Owner: {{ property.owner.name }}</p>
//          <p class="interested-count" (click)="viewInterested(property)">
//     ❤️ {{ property.interestedTenants?.length || 0 }} Interested
//   </p>

//         <div class="card-buttons">
//           <button class="edit-btn" (click)="editProperty(property)">✏️ Edit</button>
//           <button class="delete-btn" *ngIf="property._id" (click)="deleteProperty(property._id)">🗑 Delete</button>
//         </div>
//       </div>
//     </div>
//   </div>
//   <button (click)="goToAddProperty()">➕ Add Property</button>
// </div>

//   `
// })
// export class MyPropertiesComponent implements OnInit {

//   properties: Property[] = [];
//   user: any;
// // prevImage(property: Property) {
// //   if (!property.images || property.images.length === 0) return;
// //   property.currentImage =
// //     property.currentImage === 0 ? property.images.length - 1 : property.currentImage! - 1;
// // }

// // nextImage(property: Property) {
// //   if (!property.images || property.images.length === 0) return;
// //   property.currentImage =
// //     property.currentImage === property.images.length - 1 ? 0 : property.currentImage! + 1;
// // }
// goToAddProperty() {
//   this.router.navigate(['/owner/add-property']);
// }
// currentImageIndex: { [key: string]: number } = {};

// prevImage(property: Property) {
//   const id = property._id!;
//   const len = property.images.length;
//   this.currentImageIndex[id] = (this.currentImageIndex[id] || 0) - 1;
//   if (this.currentImageIndex[id] < 0) this.currentImageIndex[id] = len - 1;
// }

// nextImage(property: Property) {
//   const id = property._id!;
//   const len = property.images.length;
//   this.currentImageIndex[id] = (this.currentImageIndex[id] || 0) + 1;
//   if (this.currentImageIndex[id] >= len) this.currentImageIndex[id] = 0;
// } 


// constructor(
//   private router: Router,                  // Router instance
//   @Inject(PLATFORM_ID) private platformId: Object  // PLATFORM_ID instance
// ) {}

//   ngOnInit() {

//     if (isPlatformBrowser(this.platformId)) {

//       this.user = JSON.parse(localStorage.getItem('user') || '{}');

//       this.loadProperties();

//     }

//   }

//   async loadProperties() {

//     const res = await fetch('http://localhost:5000/api/properties');

//     const data = await res.json();

//     // show only properties created by this owner
//     this.properties = data.filter((p: Property) => p.owner?._id === this.user.id);

//     this.properties = data
//   .filter((p: Property) => p.owner?._id === this.user.id)
//   .map((p: Property) => ({ ...p, currentImage: 0 })); // initialize slider
//   }

//   editProperty(property: Property) {
//     // later you can route to edit page
//     this.router.navigate(['/owner/add-property'], {
//     state: { property }  // pass the property object
//   });

//   }

//   async deleteProperty(id: string) {

//     if (!confirm("Are you sure you want to delete this property?")) return;

//     await fetch(`http://localhost:5000/api/properties/${id}`, {
//       method: 'DELETE'
//     });

//     this.loadProperties();

//   }
//   viewInterested(property:any){

// if(!property.interestedTenants || property.interestedTenants.length === 0){
//   alert("No tenants interested yet.");
//   return;
// }

// let message = "Interested Tenants:\n\n";

// property.interestedTenants.forEach((tenant:any)=>{
//   message += `${tenant.name} - ${tenant.phone}\n`;
// });

// alert(message);

// this.loadProperties(); // refresh list

// }

// }
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

interface Property {
  _id?: string;
  title: string;
  description: string;
  location: string;
  rent: number;
  bedrooms: number;
  bathrooms: number;
  owner: { _id: string; name: string; email: string };
  images: string[];
  amenities: string[];
  currentImage?: number; // for slider
  interestedTenants?: {
    tenantId: string;
    name: string;
    phone: string;
  }[];
}

@Component({
  selector: 'app-my-properties',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrls: ['./my-properties.component.css'],
  template: `
    <div class="properties-container">
      <h2>My Properties</h2>

      <button class="add-property-btn" (click)="goToAddProperty()">➕ Add Property</button>

      <div *ngIf="properties.length === 0" class="no-properties">
        <p>No properties added yet.</p>
      </div>

      <div class="properties-grid">
        <div *ngFor="let property of properties" class="property-card">

          <!-- IMAGE SLIDER -->
          <div class="property-image" *ngIf="property.images && property.images.length">
            <img [src]="property.images[property.currentImage || 0]" alt="{{property.title}}" />

            <div class="image-counter">
              {{ (property.currentImage || 0) + 1 }} / {{ property.images.length }}
            </div>

            <button class="prev-arrow" (click)="prevImage(property)">‹</button>
            <button class="next-arrow" (click)="nextImage(property)">›</button>
          </div>

          <!-- PROPERTY DETAILS -->
          <div class="property-content">
            <h3>{{ property.title }}</h3>
            <p class="location-rent">{{ property.location }} - ₹{{ property.rent }} / month</p>
            <p class="description">{{ property.description }}</p>
            <p class="details">🛏 {{ property.bedrooms }} | 🛁 {{ property.bathrooms }}</p>
            <p class="owner">Owner: {{ property.owner.name }}</p>
            <p class="interested-count" (click)="viewInterested(property)">
              ❤️ {{ property.interestedTenants?.length || 0 }} Interested
            </p>

            <div class="card-buttons">
              <button class="edit-btn" (click)="editProperty(property)">✏️ Edit</button>
              <button class="delete-btn" *ngIf="property._id" (click)="deleteProperty(property._id)">🗑 Delete</button>
            </div>
          </div>
        </div>
      </div>
      <div class="popup-overlay" *ngIf="showTenantsPopup">

  <div class="popup-box">

    <h2>Interested Tenants</h2>

    <div *ngFor="let tenant of selectedProperty?.interestedTenants">

      <p><b>Name:</b> {{tenant.name}}</p>
      <p><b>Phone:</b> {{tenant.phone}}</p>
      <p><b>Offer Price:</b> ₹{{tenant.offerPrice}}</p>
      <p><b>Status:</b> {{tenant.status || 'Pending'}}</p>

      <button (click)="updateStatus(tenant,'Accepted')">Approve</button>
      <button (click)="updateStatus(tenant,'Rejected')">Reject</button>

      <hr>

    </div>

    <button (click)="showTenantsPopup=false">Close</button>

  </div>

</div>
    </div>
  `
})
export class MyPropertiesComponent implements OnInit {
  properties: Property[] = [];
  user: any;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.user = JSON.parse(localStorage.getItem('user') || '{}');
      this.loadProperties();
    }
  }

  async loadProperties() {
    const res = await fetch('http://localhost:5000/api/properties');
    const data = await res.json();

    // show only properties created by this owner
    this.properties = data
      .filter((p: Property) => p.owner?._id === this.user.id)
      .map((p: Property) => ({ ...p, currentImage: 0 })); // initialize slider
  }

  goToAddProperty() {
    this.router.navigate(['/owner/add-property']);
  }

  prevImage(property: Property) {
    if (!property.images || property.images.length === 0) return;
    property.currentImage =
      property.currentImage === 0 ? property.images.length - 1 : (property.currentImage || 0) - 1;
  }

  nextImage(property: Property) {
    if (!property.images || property.images.length === 0) return;
    property.currentImage =
      property.currentImage === property.images.length - 1 ? 0 : (property.currentImage || 0) + 1;
  }

  editProperty(property: Property) {
    this.router.navigate(['/owner/add-property'], { state: { property } });
  }

  async deleteProperty(id: string) {
    if (!confirm("Are you sure you want to delete this property?")) return;

    await fetch(`http://localhost:5000/api/properties/${id}`, {
      method: 'DELETE'
    });

    this.loadProperties();
  }

  // viewInterested(property: Property) {
  //   if (!property.interestedTenants || property.interestedTenants.length === 0) {
  //     alert("No tenants interested yet.");
  //     return;
  //   }

  //   let message = "Interested Tenants:\n\n";
  //   property.interestedTenants.forEach((tenant: any) => {
  //     message += `${tenant.name} - ${tenant.phone}\n`;
  //   });

  //   alert(message);
  // }
  selectedProperty:any = null;
showTenantsPopup = false;

viewInterested(property:any){
  this.selectedProperty = property;
  this.showTenantsPopup = true;
}
// updateStatus(tenant:any, status:string){

// fetch('http://localhost:5000/api/properties/interest/status',{
//   method:'PUT',
//   headers:{
//     'Content-Type':'application/json'
//   },
//   body: JSON.stringify({
//     propertyId:this.selectedProperty._id,
//     tenantId:tenant.tenantId,
//     status:status
//   })
// })
// .then(res=>res.json())
// .then(data=>{
//   tenant.status = status;
//   alert("Status updated");
// });

// }
updateStatus(tenant:any,status:string){

fetch('http://localhost:5000/api/properties/interest/status',{
method:'PUT',
headers:{'Content-Type':'application/json'},
body: JSON.stringify({
propertyId:this.selectedProperty._id,
tenantEntryId:tenant._id,
status:status
})
})
.then(res=>res.json())
.then(()=>{
tenant.status=status;
});

}
}