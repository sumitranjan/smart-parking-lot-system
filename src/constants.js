const VehicleType = Object.freeze({
  MOTORCYCLE: "MOTORCYCLE",
  CAR: "CAR",
  BUS: "BUS"
});

const SpotType = Object.freeze({
  MOTORCYCLE: "MOTORCYCLE",
  COMPACT: "COMPACT",
  LARGE: "LARGE"
});

const SpotStatus = Object.freeze({
  AVAILABLE: "AVAILABLE",
  OCCUPIED: "OCCUPIED"
});

const TicketStatus = Object.freeze({
  ACTIVE: "ACTIVE",
  CLOSED: "CLOSED"
});

module.exports = {
  VehicleType,
  SpotType,
  SpotStatus,
  TicketStatus
};
