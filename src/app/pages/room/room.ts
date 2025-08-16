import { Component, inject } from '@angular/core';
import { RoomService } from '../../services/room.service';
import { RoomModel } from '../../model/room.model';

@Component({
  selector: 'app-room',
  imports: [],
  templateUrl: './room.html',
  styleUrl: './room.css'
})
export class Room {
  
  rooms: RoomModel[];
  private roomService = inject(RoomService);
  
  ngOnInit() {
    this.roomService.findAll().subscribe(data => {
      this.rooms = data;
    });
  }
}
