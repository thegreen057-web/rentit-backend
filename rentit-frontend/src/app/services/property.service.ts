import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable ,of} from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private baseUrl = 'http://localhost:5000/api/properties';

  constructor(private http: HttpClient) {}
  getAllProperties(): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}`);
}
   getOwnerProperties(ownerId: string): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/owner/${ownerId}`);
}

  createProperty(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/create`, data);
  }
  // // ✅ Get all available properties
  // getAllProperties() {
  //   return this.http.get<any[]>(`${this.baseUrl}`);
  // }

  // ✅ Get property by ID
  getPropertyById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  // ✅ Create property (owner)
  // createProperty(data: any) {
  //   return this.http.post<any>(`${this.baseUrl}`, data);
  // }

  // // ✅ Update property (owner)
  // updateProperty(id: string, data: any) {
  //   return this.http.put<any>(`${this.baseUrl}/${id}`, data);
  // }
  updateProperty(id: string, data: any) {
  return this.http.put(`http://localhost:5000/api/properties/${id}`, data);
}
  // ✅ Delete property (owner)
  deleteProperty(id: string) {
    return this.http.delete<any>(`${this.baseUrl}/${id}`);
  }
}


