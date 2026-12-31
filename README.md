# Checkpoint TypeScript Fundamentals

The [Vehicle interface](src/vehicle.ts) declares the make, model, year and a start method returning void. TypeScript interfaces disappear during compilation, so the [example](src/index.ts) provides the generic start behavior on a Vehicle object. The Car class implements the same interface with its own message.

[Run the live example](https://aissamammou27-svg.github.io/Checkpoint-TypeScript-Fundamentals/)

## Run with Node.js

```sh
npm ci
npm run build
npm start
```

Expected output

```text
Engine started
Car engine started
```

The compiled JavaScript is included in [dist](dist). Run `npm test` to rebuild and verify the constructor and console output.
