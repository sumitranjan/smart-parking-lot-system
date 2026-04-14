const Vehicle = require("./domain/Vehicle");
const { VehicleType } = require("./constants");
const createParkingLotSystem = require("./factory/createParkingLotSystem");

async function main() {
  const { parkingLot, parkingLotService } = createParkingLotSystem();

  console.log(`Parking Lot: ${parkingLot.name}`);
  console.log("Initial availability:", parkingLotService.getAvailability());

  const motorcycle = new Vehicle({
    registrationNumber: "MH12-BIKE-1001",
    type: VehicleType.MOTORCYCLE
  });

  const car = new Vehicle({
    registrationNumber: "MH12-CAR-2002",
    type: VehicleType.CAR
  });

  const bus = new Vehicle({
    registrationNumber: "MH12-BUS-3003",
    type: VehicleType.BUS
  });

  const now = new Date();

  const [bikeTicket, carTicket, busTicket] = await Promise.all([
    parkingLotService.checkIn(motorcycle, new Date(now.getTime() - 40 * 60 * 1000)),
    parkingLotService.checkIn(car, new Date(now.getTime() - 125 * 60 * 1000)),
    parkingLotService.checkIn(bus, new Date(now.getTime() - 190 * 60 * 1000))
  ]);

  console.log("Issued tickets:", [bikeTicket, carTicket, busTicket]);
  console.log("Availability after check-in:", parkingLotService.getAvailability());

  const checkoutResults = await Promise.all([
    parkingLotService.checkOut(motorcycle.registrationNumber, now),
    parkingLotService.checkOut(car.registrationNumber, now),
    parkingLotService.checkOut(bus.registrationNumber, now)
  ]);

  console.log("Checkout results:", checkoutResults);
  console.log("Final availability:", parkingLotService.getAvailability());
}

main().catch((error) => {
  console.error("Application error:", error.message);
  process.exitCode = 1;
});
