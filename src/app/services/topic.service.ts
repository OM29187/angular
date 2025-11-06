import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TopicService {

  private API_URL = 'https://script.google.com/macros/s/AKfycbxNcl29jSBpTPxbGC31mS9fFHRH0gG95zPK4EntBG3zhugOOVxqWplBv7wIT_yVMVU/exec';

  constructor(private http: HttpClient) { }

  getTopics() {
    return this.http.get<any[]>(this.API_URL);
  }

  addTopic(data: any) {
    return this.http.post(this.API_URL, data);
  }
}
