import { EDirection } from "./EDirection";

export interface Elevator {
  elevatorId: number;                // Elevator number
  currentFloor: number;       // Current floor
  direction: EDirection// Current direction
  upRequests: number[];       // Pending up requests
  downRequests: number[]; 
  internalRequests: number[];     // Pending down requests
  isIdle: boolean;          // Convenience flag
}
