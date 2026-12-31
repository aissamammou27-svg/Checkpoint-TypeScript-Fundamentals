import { Car } from "./vehicle.js";
// The interface declares start(). This object supplies the generic behavior.
const vehicle = {
    make: "Yamaha",
    model: "MT-07",
    year: 2023,
    start() {
        console.log("Engine started");
    },
};
const car = new Car("Toyota", "Corolla", 2024);
vehicle.start();
car.start();
