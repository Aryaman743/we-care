//import { Injectable } from '@angular/core';
//import { HttpClient } from '@angular/common/http';


//@Injectable({
  //providedIn: 'root'
//})
//export class SignupService {
  //register(arg0: string, value: any) {

    //throw new Error('Method not implemented.');
  //}

  //constructor(private http: HttpClient) { }


//}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignupService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  register(role: string, data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/${role}`, data);
  }
}

