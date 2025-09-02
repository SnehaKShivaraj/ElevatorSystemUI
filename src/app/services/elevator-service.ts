import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EDirection } from '../models/EDirection';
import { Observable } from 'rxjs';
import { AppSettings } from '../config/app-settings';
import { ElevatorSettings } from '../config/elevator-settings';
import { Elevator } from '../models/Elevator';

@Injectable({
  providedIn: 'root'
})
export class ElevatorService {
  private elevatorsApiUrl = `${AppSettings.apiUrl}/elevators`; // your backend endpoint

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'x-api-key': AppSettings.apiKey
    });
  }

  callElevator(floor: number, direction: EDirection): Observable<any> {
    const body = {
    Floor: floor,
    Direction: direction  // EDirection.Up or EDirection.Down
    };
    console.log(body);
    return this.http.post(
      `${this.elevatorsApiUrl}/call`,
      body,
      { headers: this.getHeaders() }
    );
  }

  requestInternal(elevatorId: number, destinationFloor: number): Observable<any> {
    const body = {
    Floor: destinationFloor,
    ElevatorId : elevatorId  // EDirection.Up or EDirection.Down
    };
    console.log(body);

    return this.http.post(
      `${this.elevatorsApiUrl}/press`,
        body,
      { headers: this.getHeaders() }
    );
  }

  getElevatorStatus(): Observable<Elevator[]> {
    return this.http.get<Elevator[]>(`${this.elevatorsApiUrl}`, { headers: this.getHeaders() });
  }

    getElevatorSettings(): Observable<ElevatorSettings> {
    return this.http.get<ElevatorSettings>(`${this.elevatorsApiUrl}/settings`, { headers: this.getHeaders() });
  }
}
