// // import { Component } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { RequestService } from '../../../../services/request.service';

// // @Component({
// //   selector: 'app-send-request',
// //   templateUrl: './send-request.component.html',
// //   styleUrls: ['./send-request.component.css'],
// //   imports: [CommonModule, FormsModule]
// // })
// // export class SendRequestComponent {

// //   request: any = {
// //     message: '',
// //     moveInDate: '',
// //     rentalDuration: '',
// //     numberOfOccupants: '',
// //     contactPhone: '',
// //     employmentStatus: '',
// //     monthlyIncome: ''
// //   };

// //   constructor(private requestService: RequestService) {}

// //   submitRequest() {

// //     const data = {
// //       ...this.request,
// //       tenantId: localStorage.getItem('userId'),
// //       ownerId: 'OWNER_ID_HERE',       // pass dynamically
// //       propertyId: 'PROPERTY_ID_HERE'  // pass dynamically
// //     };

// //     this.requestService.sendRequest(data).subscribe({
// //       next: () => {
// //         alert("Request Sent Successfully ✅");
// //       },
// //       error: (err: any) => console.error(err)
// //     });

// //   }
// // }   
// import { Component, Input } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { RequestService } from '../../../../services/request.service';

// @Component({
//   selector: 'app-send-request',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './send-request.component.html',
//   styleUrls: ['./send-request.component.css']
// })
// export class SendRequestComponent {

//   @Input() property: any;   // property passed from parent

//   request = {
//     message: '',
//     moveInDate: '',
//     rentalDuration: '',
//     numberOfOccupants: 1,
//     contactPhone: '',
//     employmentStatus: '',
//     monthlyIncome: 0
//   };

//   constructor(private requestService: RequestService) {}

//   submitRequest() {

//     const data = {
//       tenantId: localStorage.getItem('userId'),
//       ownerId: this.property.owner,      // real owner id
//       propertyId: this.property._id,     // real property id
//       ...this.request
//     };

//     this.requestService.sendRequest(data).subscribe({
//       next: (res) => {
//         alert("Request Sent Successfully ✅");
//         console.log(res);
//       },
//       error: (err) => {
//         console.error("Error sending request:", err);
//         alert("Failed to send request ❌");
//       }
//     });
//   }
// }