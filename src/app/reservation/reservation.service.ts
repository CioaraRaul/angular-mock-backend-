import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private apiUrl = 'http://localhost:3001';
  private reservation: Reservation[] = [];

  constructor(private http: HttpClient) {}

  //crud

  getReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/reservations`);
  }

  getReservation(id: string): Reservation | undefined {
    return this.reservation.find((res) => res.id === id);
  }

  addReservation(reservation: Reservation): void {
    reservation.id = Date.now().toString();

    this.reservation.push(reservation);
  }

  deleteReservation(id: string): void {
    let index = this.reservation.findIndex((res) => res.id === id);
    this.reservation.splice(index, 1);
  }

  updateReservation(id: string, updateReservation: Reservation): void {
    let index = this.reservation.findIndex((res) => res.id === id);

    this.reservation[index] = updateReservation;
  }
}
