---

## 📌 `booking-app/README.md`

````md
# Booking App (Micro-Frontend)

This app handles **facility bookings**.

## Features

- `BookingList` → list of existing bookings.
- `BookingForm` → create a new booking.

## Module Federation Exposes

- `./BookingList`
- `./BookingForm`
- `./plugin` (manifest with routes & permissions)

## Permissions

- Accessible by `User` and `Admin`.

## Development

```bash
cd booking-app
npm install
npm start
```
````
