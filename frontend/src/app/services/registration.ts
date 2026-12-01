
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {

  private apiUrl = 'http://localhost:5000/api/register';

  constructor(private http: HttpClient) {}

  // POST - Save registration
  registerUser(userData: any): Observable<any> {
    return this.http.post(this.apiUrl, userData);
  }

  // GET - Retrieve all registrations
  getAllRegistrations(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // PUT - Update registration
  updateRegistration(id: number, userData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, userData);
  }

  // DELETE - Delete registration
  deleteRegistration(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
