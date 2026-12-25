
const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const Booking = require("../models/booking.js");
const Listing = require("../models/listing.js");
const bookingController = require("../controllers/booking.js");

const { isLoggedIn } = require("../middleware.js");

router.get("/", isLoggedIn, wrapAsync(bookingController.renderMyBookings));

router.post("/:id", isLoggedIn, wrapAsync(async (req, res) => {
    const { checkIn, checkOut, guests } = req.body;

    const listing = await Listing.findById(req.params.id);

    if (!listing) {
        req.flash("error", "Property not found!");
        return res.redirect("/listings");
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (
        !checkIn ||
        !checkOut ||
        isNaN(start.getTime()) ||
        isNaN(end.getTime()) ||
        start < today ||
        end <= start
    ) {
        req.flash("error", "Please select valid booking dates!");
        return res.redirect(`/listings/${listing._id}`);
    }

    if (!Number.isInteger(Number(guests)) || Number(guests) < 1) {
        req.flash("error", "Please enter a valid number of guests!");
        return res.redirect(`/listings/${listing._id}`);
    }

    const existingBooking = await Booking.findOne({
        listing: listing._id,
        status: "Confirmed",
        checkIn: { $lt: end },
        checkOut: { $gt: start }
    });

    if (existingBooking) {
        req.flash("error", "This property is already booked for those dates!");
        return res.redirect(`/listings/${listing._id}`);
    }

    const nights = Math.round(
        (end - start) / (1000 * 60 * 60 * 24)
    );

    const totalPrice = nights * listing.price;

    const booking = new Booking({
        listing: listing._id,
        user: req.user._id,
        checkIn: start,
        checkOut: end,
        guests: Number(guests),
        totalPrice: totalPrice,
        status: "Confirmed"
    });

    await booking.save();

    req.flash("success", "Your booking has been confirmed!");
    res.redirect("/bookings");
}));


router.post("/:bookingId/cancel", isLoggedIn, wrapAsync(async (req, res) => {

    const booking = await Booking.findOne({
        _id: req.params.bookingId,
        user: req.user._id
    });

    if (!booking) {
        req.flash("error", "Booking not found!");
        return res.redirect("/bookings");
    }

    if (booking.status === "Cancelled") {
        req.flash("error", "This booking is already cancelled!");
        return res.redirect("/bookings");
    }

    booking.status = "Cancelled";
    await booking.save();

    req.flash("success", "Your booking has been cancelled!");
    res.redirect("/bookings");
}));


module.exports = router;
