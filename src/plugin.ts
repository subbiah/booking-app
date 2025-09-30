import type { PluginMeta } from "../../host/src/app/plugin-types";
const meta: PluginMeta = {
  name: "Booking",
  scope: "booking_app",
  routes: [
    {
      path: "/booking",
      scope: "booking_app",
      module: "./BookingList",
      title: "Bookings",
      permissions: ["User", "Admin"],
      group: "Booking",
    },
    {
      path: "/booking/new",
      scope: "booking_app",
      module: "./BookingForm",
      title: "New Booking",
      permissions: ["User", "Admin"],
      group: "Booking",
    },
  ],
};
export default meta;
