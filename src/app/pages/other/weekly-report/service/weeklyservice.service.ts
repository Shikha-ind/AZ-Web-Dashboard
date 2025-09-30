import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Weekly {
  created_at?: string;
  value: string; // e.g., "2024-07"
  label: string; // e.g., "July 2024"
  action: string;
  
}

@Injectable({
  providedIn: 'root'
})
export class WeeklyserviceService {

private apiUrl = 'http://localhost:4000/api/weekly-report';
    
      constructor(private http: HttpClient) {}
    
      getWeekly(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
      }
    
     addWeekly(formData: FormData) {
     
      return this.http.post(`${this.apiUrl}`, formData);
    }
    
     deleteWeekly(wr_id: string): Observable<any> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    
        return this.http.delete(`${this.apiUrl}/${wr_id}`, { headers });
      }

      updateWeekly(wr_id: string, updatedData: any): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

        return this.http.put(`${this.apiUrl}/${wr_id}`, updatedData, { headers });
      }
    
       /** Get regions list from server */
  getRegions(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/regions`);
  }
    
// Get month
// getMonths(): Observable<Weekly[]> {
//   return this.http.get<Weekly[]>(`${this.apiUrl}/months`);
// }
}
