// Step 1: Define the Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Step 2: Implement the Car class
class Car implements Vehicle {
  constructor(
    public make: string,
    public model: string,
    public year: number
  ) {}

  start(): void {
    console.log("Car engine started");
  }
}

// Step 3: Create an instance of Car
const myCar = new Car("Toyota", "Corolla", 2020);

// Step 4: Call the start method
myCar.start();
