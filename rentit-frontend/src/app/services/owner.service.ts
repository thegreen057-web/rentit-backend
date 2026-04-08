// import { Injectable, inject, PLATFORM_ID } from '@angular/core';
// import { isPlatformBrowser } from '@angular/common';

// @Injectable({
//   providedIn: 'root'
// })
// export class OwnerService {

//   private platformId = inject(PLATFORM_ID);

//   getOwner() {
//     if (isPlatformBrowser(this.platformId)) {
//       const data = localStorage.getItem('user');
//       return data ? JSON.parse(data) : null;
//     }
//     return null;
//   }

//   getOwnerId(): string | null {
//     const owner = this.getOwner();
//     return owner?.id || null;
//   }

//   isOwner(): boolean {
//     const owner = this.getOwner();
//     return owner?.role === 'owner';
//   }
// }