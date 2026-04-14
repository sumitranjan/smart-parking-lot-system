const { SpotStatus } = require("../constants");

class ParkingSpot {
  constructor({ id, floorNumber, spotNumber, type }) {
    this.id = id;
    this.floorNumber = floorNumber;
    this.spotNumber = spotNumber;
    this.type = type;
    this.status = SpotStatus.AVAILABLE;
    this.currentVehicleRegistrationNumber = null;
  }

  isAvailable() {
    return this.status === SpotStatus.AVAILABLE;
  }

  assignVehicle(vehicle) {
    this.status = SpotStatus.OCCUPIED;
    this.currentVehicleRegistrationNumber = vehicle.registrationNumber;
  }

  release() {
    this.status = SpotStatus.AVAILABLE;
    this.currentVehicleRegistrationNumber = null;
  }
}

module.exports = ParkingSpot;
