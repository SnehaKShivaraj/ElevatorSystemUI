import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { EDirection } from '../models/EDirection';
import { ElevatorService } from '../services/elevator-service';
import { AppSettings } from '../config/app-settings';
import { ElevatorSettings } from '../config/elevator-settings';
import { Elevator } from '../models/Elevator';

@Component({
  selector: 'app-building',
  imports: [CommonModule],
  templateUrl: './building.html',
  styleUrl: './building.scss',
  standalone: true
})
export class Building {
  totalFloors = 0;
  totalElevators = 0;
  elevators: Elevator[] = [];
  floors: number[] = [];
  pendingUpRequests: Set<number> = new Set();
  pendingDownRequests: Set<number> = new Set();
  Direction = EDirection;

  constructor(private elevatorService: ElevatorService) { }

  ngOnInit() {
    this.elevatorService.getElevatorSettings().subscribe(
      {
        next: (res) => {
          console.log(res);
          this.totalFloors = res.numberOfFloors;
          this.totalElevators = res.numberOfElevators;
          console.log(this.totalFloors);
          this.initializeFloorsAndElevators();

        },
        error: (err) => console.error(err)

      });
    console.log("calling next");


    this.pollElevators();
  }

  initializeFloorsAndElevators() {
    console.log("hehdssss" + this.floors);
    this.floors = Array.from({ length: this.totalFloors }, (_, i) => i + 1);
    this.elevators = Array.from({ length: this.totalElevators }, (_, i) => ({
      elevatorId: i + 1,
      currentFloor: 1,
      direction: EDirection.Idle, // initial direction
      upRequests: [] as number[],
      downRequests: [] as number[],
      isIdle: true,
      internalRequests: [] as number[]
    }));
    console.log(this.floors);
    console.log(this.elevators);
  }
  // External request from floor
  callElevator(floor: number, direction: EDirection) {
    this.elevatorService.callElevator(floor, direction).subscribe();
  }

  // Internal request inside elevator
  pressInternalButton(elevatorId: number, floor: number) {
    this.elevatorService.requestInternal(elevatorId, floor).subscribe({
      next: () => {
        // Find the elevator and mark this floor as pending
        const elevator = this.elevators.find(e => e.elevatorId === elevatorId);
        if (elevator) {
          if (!elevator.internalRequests) {
            elevator.internalRequests = [];
          }
          if (!elevator.internalRequests.includes(floor)) {
            elevator.internalRequests.push(floor);
          }
        }
      },
      error: (err) => console.error(err)
    });
  }

  pollElevators() {
    setInterval(() => {
      this.elevatorService.getElevatorStatus().subscribe({
        next: (data) => {
          data.forEach(newElevator => {
            const existing = this.elevators.find(e => e.elevatorId === newElevator.elevatorId);
            if (existing) {
              existing.currentFloor = newElevator.currentFloor;
              existing.direction = newElevator.direction;
              existing.upRequests = [...newElevator.upRequests];
              existing.downRequests = [...newElevator.downRequests];
// Update internalRequests: keep only floors that still exist in up or down requests
            const pendingFloors = new Set([
              ...(newElevator.upRequests || []),
              ...(newElevator.downRequests || [])
            ]);

            existing.internalRequests = (newElevator.internalRequests || []).filter(floor =>
              pendingFloors.has(floor)
            );            }
          });
        },
        error: (err) => console.error(err)
      });
    }, 10000);
  }

  isInternalRequest(elevator:Elevator, floor:number){
    return elevator.internalRequests?.includes(floor);
  }
  isFloorPending(floor: number, direction: EDirection) {
    if (EDirection.Up == direction)
      return this.elevators.some(e => e.downRequests?.includes(floor));

    return this.elevators.some(e => e.upRequests?.includes(floor));
  }

}
