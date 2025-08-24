import { Component, inject } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { RoomService } from '../../services/room.service';
import { RoomModel } from '../../model/room.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { environment } from '../../../environments/environment.development';

@Component({
  selector: 'app-room',
  imports: [MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './room.html',
  styleUrl: './room.css'
})
export class Room {
  
  rooms: RoomModel[];
  gridCols = 3;
  private roomService = inject(RoomService);
  defaultImgRoom: string = `${environment.DEFAULT_IMG_ROOM}`;

  constructor(private breakpointObserver: BreakpointObserver) {
    this.breakpointObserver.observe([
      Breakpoints.Handset
    ]).subscribe(result => {
      this.gridCols = result.matches ? 1 : 2;
    });
  }

  ngOnInit() {
    this.roomService.findAll().subscribe(data => {
      this.rooms = data;
    });
  }

  onAddClick() {
    console.log('Agregar botón clickeado');
  }

  onUpdateClick(id: number) {
    console.log('Update botón clickeado');
    console.log(id);
  }
}
