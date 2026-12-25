
const Booking = require("../models/booking.js");

module.exports.renderMyBookings = async (req, res) => {
    const bookings = await Booking.find({
        user: req.user._id
    })
    .populate("listing")
    .sort({ createdAt: -1 });

    res.render("listings/mybookings.ejs", { bookings });
};
