import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { filter, map, Observable } from 'rxjs';
import { Detail } from '../detail.interface';

@Injectable({
  providedIn: 'root',
})
export class SportsService {
  private url ="http://localhost:3000/matches"
   
 
  constructor(private http: HttpClient){}

  getmatches():Observable<any[]>{
    return this.http.get<any[]>(this.url);

  }
  getmatchdetail(id: number):Observable<Detail>{
    return this.http.get<Detail>(`${this.url}/${id}`)
      
    
    
  }
}
