import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";
import { Car } from "./dist/vehicle.js";

test("Car stores its constructor arguments", () => {
  const car = new Car("Honda", "Civic", 2021);
  assert.equal(car.make, "Honda");
  assert.equal(car.model, "Civic");
  assert.equal(car.year, 2021);
});

test("the compiled example prints both start messages in order", () => {
  const output = execFileSync(process.execPath, ["dist/index.js"], { encoding: "utf8" });
  assert.deepEqual(output.trimEnd().split(/\r?\n/), [
    "Engine started",
    "Car engine started",
  ]);
});
