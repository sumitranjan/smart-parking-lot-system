const { TicketStatus } = require("../constants");

class ParkingTicket {
  constructor({ id, vehicle, spotId, entryTime = new Date() }) {
    this.id = id;
    this.vehicleRegistrationNumber = vehicle.registrationNumber;
    this.vehicleType = vehicle.type;
    this.spotId = spotId;
    this.entryTime = entryTime;
    this.exitTime = null;
    this.status = TicketStatus.ACTIVE;
    this.fee = 0;
  }

  close(exitTime, fee) {
    this.exitTime = exitTime;
    this.status = TicketStatus.CLOSED;
    this.fee = fee;
  }
}

module.exports = ParkingTicket;
