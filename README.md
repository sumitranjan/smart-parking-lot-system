# Smart Parking Lot System

## Overview

This project contains an industry-style low-level design for a smart parking lot backend in JavaScript.

It supports:

- Automatic parking spot allocation by vehicle type
- Vehicle check-in and check-out
- Real-time availability tracking
- Fee calculation by stay duration and vehicle category
- Concurrency-safe entry and exit operations

## Design

### Core domain objects

- `Vehicle`: Captures registration number and type
- `ParkingSpot`: Represents a single spot with floor, type, and occupancy state
- `ParkingTicket`: Tracks entry time, exit time, spot, and fee
- `ParkingLot`: Aggregates parking configuration and business rules

### Service layer

- `ParkingLotService`: Main application service for check-in, check-out, and availability
- `SpotAllocator`: Encapsulates spot search/allocation strategy
- `FeeCalculator`: Encapsulates pricing policy

### Repository layer

- `ParkingSpotRepository`: In-memory spot store
- `ParkingTicketRepository`: In-memory ticket store

### Concurrency strategy

`ParkingLotService` uses an async mutex to serialize state-changing operations. In a real production system, this would typically be backed by:

- database row locks
- optimistic locking with versioning
- Redis distributed locks for multi-instance deployments

## Data model

### `parking_spots`

- `id`
- `floorNumber`
- `spotNumber`
- `spotType`
- `status`
- `currentVehicleRegistrationNumber`

### `parking_tickets`

- `id`
- `vehicleRegistrationNumber`
- `vehicleType`
- `spotId`
- `entryTime`
- `exitTime`
- `status`
- `fee`

## Allocation strategy

The allocator chooses the first available spot that can support the incoming vehicle type:

- `MOTORCYCLE` -> motorcycle, compact, large
- `CAR` -> compact, large
- `BUS` -> large

This keeps allocation simple, predictable, and easy to optimize later.

## Run

```bash
npm start
```

## Sample output

The demo in `src/index.js`:

- builds a parking lot
- parks a motorcycle, car, and bus
- simulates elapsed time
- checks vehicles out
- prints spot availability and fees
