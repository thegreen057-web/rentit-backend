// import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
// import { CommonModule, isPlatformBrowser } from '@angular/common';
// import { FormsModule } from '@angular/forms';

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
// }

// @Component({
//   selector: 'app-owner-properties',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   // templateUrl: './properties.component.html'
//   template: `

//   <h2>Add Property</h2>

//   <div style="margin-bottom:20px">

//     <input [(ngModel)]="title" placeholder="Title">

//     <input [(ngModel)]="description" placeholder="Description">

//     <input [(ngModel)]="location" placeholder="Location">

//     <input [(ngModel)]="rent" type="number" placeholder="Rent">

//     <input [(ngModel)]="bedrooms" type="number" placeholder="Bedrooms">

//     <input [(ngModel)]="bathrooms" type="number" placeholder="Bathrooms">
//       <label>Upload Property Images</label>
//   <input type="file" multiple (change)="onImageSelect($event)">
  
//     <button (click)="createProperty()">Create Property</button>

//   </div>

//   <h2>My Properties</h2>

//   <div *ngFor="let property of properties" style="border:1px solid #ccc;padding:10px;margin-bottom:10px">

//     <h3>{{property.title}}</h3>
//       <img *ngIf="property.images && property.images.length > 0"
//      [src]="property.images[0]"
//      width="200">

//     <p>{{property.location}} - ₹{{property.rent}}</p>

//     <p>{{property.description}}</p>

//     <p>Bedrooms: {{property.bedrooms}} | Bathrooms: {{property.bathrooms}}</p>

//     <button (click)="deleteProperty(property._id || '')">Delete</button>

//   </div>
//   `
// })
// export class PropertiesComponent implements OnInit {

//   title = '';
//   description = '';
//   location = '';
//   rent!: number;
//   bedrooms!: number;
//   bathrooms!: number;
//   selectedImages: string[] = [];

//   properties: Property[] = [];
//   user: any;

//   constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

//   ngOnInit() {
//     if (isPlatformBrowser(this.platformId)) {
//       this.user = JSON.parse(localStorage.getItem('user') || '{}');
//       this.loadProperties();
//     }
//   }

//   async loadProperties() {
//     const res = await fetch('http://localhost:5000/api/properties');
//     const data = await res.json();
//     this.properties = data;
//   }
//   onImageSelect(event: any) {

//   const files = event.target.files;
//    // limit to 4 images
//   if (files.length > 4) {
//     alert("You can upload maximum 4 images");
//     return;
//   }

//   this.selectedImages = [];

//   for (let file of files) {

//     const reader = new FileReader();

//     reader.onload = () => {
//       this.selectedImages.push(reader.result as string);
//     };

//     reader.readAsDataURL(file);
//   }

// }

//   async createProperty() {

//     const property = {
//       title: this.title,
//       description: this.description,
//       location: this.location,
//       rent: this.rent,
//       bedrooms: this.bedrooms,
//       bathrooms: this.bathrooms,
//       ownerId: this.user.id,
//       amenities: [],
//       images: this.selectedImages
//     };

//     console.log("Sending to server:", property);

//     const res = await fetch('http://localhost:5000/api/properties', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(property)
//     });

//     const data = await res.json();
//     console.log(data);

//     this.loadProperties();
//   }

//   async deleteProperty(id: string) {

//     await fetch(`http://localhost:5000/api/properties/${id}`, {
//       method: 'DELETE'
//     });

//     this.loadProperties();
//   }
// }
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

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
}

@Component({
  selector: 'app-owner-properties',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './properties.component.html',
   styleUrls: ['./properties.component.css'] 
  // template: `

  // <h2>Add / Edit Property</h2>

  // <div style="margin-bottom:20px">
    
  //   <input [(ngModel)]="title" placeholder="Title">

  //   <input [(ngModel)]="description" placeholder="Description">

  //   <input [(ngModel)]="location" placeholder="Location">

  //   <input [(ngModel)]="rent" type="number" placeholder="Rent">

  //   <input [(ngModel)]="bedrooms" type="number" placeholder="Bedrooms">

  //   <input [(ngModel)]="bathrooms" type="number" placeholder="Bathrooms">

  //   <label>Upload Property Images</label>
  //   <input type="file" multiple (change)="onImageSelect($event)">

  //   <div *ngFor="let img of selectedImages; let i = index" style="margin:10px 0">

  //     <img [src]="img" width="120">

  //     <button (click)="moveImageLeft(i)">⬅</button>

  //     <button (click)="moveImageRight(i)">➡</button>

  //   </div>

  //   <button (click)="createProperty()">
  //     {{ editingPropertyId ? 'Update Property' : 'Create Property' }}
  //   </button>

  // </div>


 

  // `
})
export class PropertiesComponent implements OnInit {
  viewMode: 'list' | 'add' = 'list';
  title = '';
  description = '';
  location = '';
  rent!: number;
  bedrooms!: number;
  bathrooms!: number;

  selectedImages: string[] = [];
  editingPropertyId: string | null = null;

  properties: Property[] = [];
  user: any;
  

  // constructor(@Inject(PLATFORM_ID) private platformId: Object) {}
  constructor(
  private router: Router,                  // Router instance
  @Inject(PLATFORM_ID) private platformId: Object  // PLATFORM_ID instance
) {}
  ngOnInit() {

    if (isPlatformBrowser(this.platformId)) {
      this.user = JSON.parse(localStorage.getItem('user') || '{}');
      this.loadProperties();
    }
     const property = history.state.property; // <-- get the passed property

    if (property) {
      this.editingPropertyId = property._id || null;
      this.title = property.title;
      this.description = property.description;
      this.location = property.location;
      this.rent = property.rent;
      this.bedrooms = property.bedrooms;
      this.bathrooms = property.bathrooms;
      this.selectedImages = property.images || [];
    }
  }

  async loadProperties() {

    const res = await fetch('http://localhost:5000/api/properties');
    const data = await res.json();

    
    this.properties = data.reverse();

  }
  


  onImageSelect(event: any) {

    const files = event.target.files;

    if (files.length > 4) {
      alert("You can upload maximum 4 images");
      return;
    }

    this.selectedImages = [];

    for (let file of files) {

      const reader = new FileReader();

      reader.onload = () => {
        this.selectedImages.push(reader.result as string);
      };

      reader.readAsDataURL(file);
    }

  }


  moveImageLeft(index: number) {

    if (index === 0) return;

    const temp = this.selectedImages[index];

    this.selectedImages[index] = this.selectedImages[index - 1];

    this.selectedImages[index - 1] = temp;

  }


  moveImageRight(index: number) {

    if (index === this.selectedImages.length - 1) return;

    const temp = this.selectedImages[index];

    this.selectedImages[index] = this.selectedImages[index + 1];

    this.selectedImages[index + 1] = temp;

  }

editProperty(property: Property) {

  this.editingPropertyId = property._id || null;

  this.title = property.title;
  this.description = property.description;
  this.location = property.location;
  this.rent = property.rent;
  this.bedrooms = property.bedrooms;
  this.bathrooms = property.bathrooms;

  this.selectedImages = property.images || [];

  

}


  async createProperty() {
    const property = {
      title: this.title,
      description: this.description,
      location: this.location,
      rent: this.rent,
      bedrooms: this.bedrooms,
      bathrooms: this.bathrooms,
      ownerId: this.user.id,
      amenities: [],
      images: this.selectedImages

    };
    let url = 'http://localhost:5000/api/properties';
    let method = 'POST';
    if (this.editingPropertyId) {
      url = `http://localhost:5000/api/properties/${this.editingPropertyId}`;
      method = 'PUT';
    }
    await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(property)
    });
    this.resetForm();
    this.loadProperties();
    // Navigate to My Properties page after creating/updating
    this.router.navigate(['/owner/my-properties']);
}
  resetForm() {

    this.title = '';
    this.description = '';
    this.location = '';
    this.rent = 0;
    this.bedrooms = 0;
    this.bathrooms = 0;

    this.selectedImages = [];
    this.editingPropertyId = null;

  }

}