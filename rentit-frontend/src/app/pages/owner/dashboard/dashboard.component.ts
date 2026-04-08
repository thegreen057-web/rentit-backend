// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';

// @Component({
//   selector: 'app-owner-dashboard',
//   standalone: true,
//   imports: [CommonModule, RouterModule],
//   templateUrl: './dashboard.component.html',
//   styleUrls: ['./dashboard.component.css']
// })
// export class DashboardComponent implements OnInit {

//   user: any;

//   ngOnInit() {
//     this.user = JSON.parse(localStorage.getItem('user') || '{}');
//   }

//   logout() {
//     localStorage.removeItem('user');
//     window.location.href = '/login';
//   }
// }``
//22222
import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { PropertiesComponent } from '../properties/properties.component';
import{ FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-owner-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class OwnerDashboardComponent implements OnInit {

  user: any;
  private platformId = inject(PLATFORM_ID);
  showProfilePopup = false;
  showTenantsPopup = false;
selectedProperty:any = null;

profile = {
  name: '',
  email: '',
  phone: '',
  password: ''
};
  // Add these
  totalProperties: number = 0;
  totalInterested: number = 0;
  properties: any[] = []; // store properties of this owner
  

openProfilePopup(){
   console.log("Profile clicked");

  const data = localStorage.getItem('user');

  if(data){
    const owner = JSON.parse(data);

    this.profile.name = owner.name;
    this.profile.email = owner.email;
    this.profile.phone = owner.phone || '';
  }

  this.showProfilePopup = true;
}

closePopup(){
  this.showProfilePopup = false;
}
 viewInterested(property:any){
   console.log("Button clicked", property);
  this.selectedProperty = property;
  this.showTenantsPopup = true;
 }
 closeTenantsPopup(){
this.showTenantsPopup = false;
}


  constructor(private router: Router , private http: HttpClient) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const data = localStorage.getItem('user');
      this.user = data ? JSON.parse(data) : null;
      this.loadProperties();
    }
  }

  async loadProperties() {
    const res = await fetch('http://localhost:5000/api/properties');
    const allProperties = await res.json();

    // Filter only properties of this owner
    this.properties = allProperties.filter((p: any) => p.owner?._id === this.user?.id);

    // Count total properties
    this.totalProperties = this.properties.length;

    // Count total interested tenants
    this.totalInterested = this.properties.reduce(
      (sum, p) => sum + (p.interestedTenants?.length || 0),
      0
    );
    
  }
  logout() {
    localStorage.removeItem('user');
    window.location.href = '/landing';}

 
updateStatus(tenant:any,status:string){

this.http.put('http://localhost:5000/api/properties/interest/status',{
propertyId:this.selectedProperty._id,
tenantId:tenant.tenantId,
status:status
})
.subscribe(()=>{
tenant.status = status;
alert("Status updated");
});

}
}
