import { Injectable, Service } from '@angular/core';
import{ HttpClient } from '@angular/common/http';

@Injectable()
export class Prueba {
  constructor(private http: HttpClient) {
    this.http.get('https://jsonplaceholder.typicode.com/users').subscribe((data) => {
      console.log(data);
    });

  }
}
