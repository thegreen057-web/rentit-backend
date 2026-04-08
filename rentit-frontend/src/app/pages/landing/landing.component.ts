// src/app/pages/landing/landing.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PropertyService } from '../../services/property.service';
import { Router } from '@angular/router';
interface Property {
  _id?: string;
  title: string;
  location: string;
  rent: number;
  owner: any;
  images?: string[];
  currentImageIndex?: number;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements OnInit {
  properties: any[] = [];
  filteredProperties: any[] = [];
  searchCity: string = '';
  selectedProperty: any = null; // if null → listing; else → details

  filterCity = '';
filterAvailability = '';
async markInterested(property:any){

const user = JSON.parse(localStorage.getItem('user') || '{}');
console.log("USER DATA:",user);

await fetch(`http://localhost:5000/api/properties/${property._id}/interest`,{
method:'POST',
headers:{'Content-Type':'application/json'},
body: JSON.stringify({
tenantId: user.id,
tenantName: user.name,
tenantPhone: user.phone
})
})

alert("Interest sent to owner!");

}

  constructor(private propertyService: PropertyService, private router: Router) {}

  filterBhk: string = '';
filterPrice: string = '';
filterFurnishing: string = '';
filterPropertyType: string = '';
handleContact(property:any){

const storedUser = localStorage.getItem('user');
const user = storedUser ? JSON.parse(storedUser) : null;

if(!user || !user.id){
  alert("Please register or login to contact owner");
  this.router.navigate(['/register']);
  return;
}

this.selectedProperty = property;

}

applyFilters() {

this.filteredProperties = this.properties.filter(p => {

let bhkMatch = this.filterBhk ? p.bedrooms == +this.filterBhk : true;

let priceMatch = true;

if (this.filterPrice) {
const [min, max] = this.filterPrice.split('-').map(Number);
priceMatch = p.rent >= min && p.rent <= max;
}

let furnishingMatch = this.filterFurnishing
? p.furnishing === this.filterFurnishing
: true;


return bhkMatch && priceMatch && furnishingMatch  ;

});

}

  // ngOnInit(): void {
  //   // Fixed method name + typed response
  //   this.propertyService.getAllProperties().subscribe((res: any[]) => {
  //     this.properties = res;
  //     this.filteredProperties = res;
    
      
  //   });
  // }
  ngOnInit(): void {
  this.propertyService.getAllProperties().subscribe((res: any[]) => {

    this.properties = res.map((p: any) => ({
      ...p,
      currentImageIndex: 0
    }));

    this.filteredProperties = this.properties;

  });
}
  
filterByCity() {

if (!this.searchCity) {
  this.filteredProperties = this.properties;
  return;
}

const search = this.searchCity.toLowerCase();

this.filteredProperties = this.properties.filter(p =>
  p.city?.toLowerCase().includes(search) ||
  p.location?.toLowerCase().includes(search)
);

}

  viewDetails(property: any) {
    this.selectedProperty = property;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  viewPropertyDetails(property: any) {
    this.selectedProperty = property;
  }
  backToListing() {
    this.selectedProperty = null;
  }
  nextImage(property: any) {
  if (!property.images || property.images.length === 0) return;

  property.currentImageIndex =
    (property.currentImageIndex + 1) % property.images.length;
}

prevImage(property: any) {
  if (!property.images || property.images.length === 0) return;

  property.currentImageIndex =
    (property.currentImageIndex - 1 + property.images.length) % property.images.length;
}
checkLogin(property:any){

const storedUser = localStorage.getItem('user');
const user = storedUser ? JSON.parse(storedUser) : null;

if(!user || !user.id){
  alert("Please register or login to view property details");
  this.router.navigate(['/register']);
  return;
}

this.selectedProperty = property;

}
goToLogin(){
  this.router.navigate(['/login']);
}


scrollToHome() {
  document.querySelector('.hero')?.scrollIntoView({ behavior: 'smooth' });
}

scrollToContact() {
  document.querySelector('.contact-section')?.scrollIntoView({ behavior: 'smooth' });
}

showAboutPopup = false;

openAbout() {
  this.showAboutPopup = true;
}

closeAbout() {
  this.showAboutPopup = false;
}
}