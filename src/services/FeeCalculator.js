const { VehicleType } = require("../constants");

class FeeCalculator {
  constructor(hourlyRates = {}) {
    this.hourlyRates = {
      [VehicleType.MOTORCYCLE]: 10,
      [VehicleType.CAR]: 20,
      [VehicleType.BUS]: 50,
      ...hourlyRates
    };
  }

  calculate(vehicleType, entryTime, exitTime) {
    const durationInMilliseconds = exitTime.getTime() - entryTime.getTime();

    if (durationInMilliseconds < 0) {
      throw new Error("Exit time cannot be earlier than entry time");
    }

    const durationInHours = Math.ceil(durationInMilliseconds / (1000 * 60 * 60)) || 1;
    const rate = this.hourlyRates[vehicleType];

    if (!rate) {
      throw new Error(`Hourly rate missing for vehicle type ${vehicleType}`);
    }

    return durationInHours * rate;
  }
}

module.exports = FeeCalculator;
