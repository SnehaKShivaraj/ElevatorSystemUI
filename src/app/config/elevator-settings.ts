export class ElevatorSettings {
  numberOfFloors: number = 0;
  numberOfElevators: number = 0;

  // Optional constructor to initialize
  constructor(numberOfFloors: number, numberOfElevators: number) {
    this.numberOfFloors = numberOfFloors;
    this.numberOfElevators = numberOfElevators;
  }
}
