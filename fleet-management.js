class Vehicle{

/* 1. Define the Vehicle Class:
○ The constructor should include properties: type, make, model, year,
and mileage.
○ Use default values for mileage (e.g., 0).
*/
    constructor(type, make, model, year, mileage = 0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }
/* 2. Add Methods:
○ drive(distance): Increases the vehicle’s mileage by the given
distance (in kilometers or miles).
○ getDetails(): Returns a formatted string describing the vehicle’s
details */
    drive(distance) {
        if (distance < 0) {
        console.log("Distance cannot be negative.");
        return;
        }
        this.mileage += distance;
        console.log(
        `${this.make} ${this.model} drove ${distance} miles. Total mileage is now ${this.mileage} miles.`
        );
    }
/* 3. Create and Use Vehicle Objects:
○ Instantiate at least three vehicle objects with different properties (e.g.,
a car, a truck, and a motorcycle).
○ Use the drive method to simulate trips and update mileage.
○ Use the getDetails method to print each vehicle’s updated
information. */

    getDetails() {
        return `Type: ${this.type}
    Make: ${this.make}
    Model: ${this.model}
    Year: ${this.year}
    Mileage: ${this.mileage} miles\n`;
    }
}
// --- Instantiate Vehicles ---
const car = new Vehicle("Car", "Toyota", "Corolla", 2020);
const truck = new Vehicle("Truck", "Ford", "F-150", 2018, 45000);
const motorcycle = new Vehicle("Motorcycle", "Honda", "CBR600RR", 2022);

// --- Simulate driving ---
car.drive(120);
truck.drive(300);
motorcycle.drive(75);

// --- Display updated details ---
console.log("--- Vehicle Details ---");
console.log(car.getDetails());
console.log(truck.getDetails());
console.log(motorcycle.getDetails());    
