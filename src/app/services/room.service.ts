import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { RoomModel } from '../model/room.model';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private url: string = `${environment.HOST}/rooms`;

  constructor(private http: HttpClient) { }

  findAll(){
    return this.http.get<RoomModel[]>(this.url);
  }
}
