import { Routes } from '@angular/router';
import { Room } from './pages/room/room';
import { Reservation } from './pages/reservation/reservation';

export const routes: Routes = [
    { path: 'pages/room', component: Room },
    { path: 'pages/reservation', component: Reservation },
];
