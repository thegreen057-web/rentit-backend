  import { Component } from '@angular/core';
  import { FormsModule } from '@angular/forms';
  import { CommonModule } from '@angular/common';
  import { Router } from '@angular/router';
  @Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
  })
  export class HomeComponent {
    
    //added
    constructor(private router: Router) {}
  // sendMessageToOwner(ownerId: string | undefined) {
  //   if (!ownerId) {
  //     console.log("Owner ID is undefined");
  //     return;
  //   }

  //   console.log("Navigating with ownerId:", ownerId);

  //   this.router.navigate(['/messages'], {
  //     queryParams: { ownerId: ownerId }
  //   });
  // }
  sendMessageToOwner(ownerId: string | undefined) {
  console.log("OwnerId BEFORE navigation:", ownerId);

  if (!ownerId) {
    console.log("Owner ID is undefined");
    return;
  }

  this.router.navigate(['/messages'], {
    queryParams: { ownerId: ownerId }
  });
}

  properties: any[] = [];
    // Modal State
    showRequestModal = false;
    modalOwnerId: string | null = null;
    modalPropertyId: string | null = null;
    contactPhone: string = '';
    employmentStatus: string = '';
    monthlyIncome: string = '';

    // Form Fields
    message = '';
    moveInDate = '';
    duration = '';
    occupants: number = 1;

    // Open Modal
    // openRequestModal(ownerId: string, propertyId: string) {
    //   this.modalOwnerId = ownerId;
    //   this.modalPropertyId = propertyId;
    //   this.showRequestModal = true;
    // }
  
openRequestModal(ownerId: string, propertyId: string) {
  console.log("Owner ID received:", ownerId);

  this.modalOwnerId = ownerId;
  this.modalPropertyId = propertyId;

  this.showRequestModal = true;
}
  

    // Close Modal & Reset
    closeModal() {
      this.showRequestModal = false;
      this.message = '';
      this.moveInDate = '';
      this.duration = '';
      this.occupants = 1;
      this.contactPhone = '';
  this.employmentStatus = '';
  this.monthlyIncome = '';
    }

    // Submit Request
    async submitRequest() {

      const user = JSON.parse(localStorage.getItem('user') || '{}');

      if (!user || !user.id) {
        alert("User not logged in ❌");
        return;
      }

      if (!this.modalOwnerId || !this.modalPropertyId) {
        alert("Property info missing ❌");
        return;
      }

      try {
        const response = await fetch('http://localhost:5000/api/requests/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            tenantId: user.id,                       // make sure this matches your stored user
            ownerId: this.modalOwnerId,
            propertyId: this.modalPropertyId,
            message: this.message,
            moveInDate: this.moveInDate,
            rentalDuration: this.duration,            // MUST match backend field name
            numberOfOccupants: this.occupants,        // MUST match backend field name
            contactPhone: this.contactPhone,
  employmentStatus: this.employmentStatus,
  monthlyIncome: this.monthlyIncome
          })
        });

        const data = await response.json();

        if (response.ok) {
          alert("Request Sent Successfully ✅");
          this.closeModal();
        } else {
          alert(data.message || "Failed to send request ❌");
        }

      } catch (error) {
        console.error("Error:", error);
        alert("Server Error ❌");
      }
    }
  }