const wishlistController = require("../controllers/wishlist.js");
const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn } = require("../middleware.js");

const User = require("../models/user.js");
const Listing = require("../models/listing.js");

router.get("/", isLoggedIn,
    wrapAsync(wishlistController.renderWishlist)
);


router.post("/:id", isLoggedIn, wrapAsync(async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    await User.findByIdAndUpdate(req.user._id, {
        $addToSet: { wishlist: id }
    });

    req.flash("success", "Added to your wishlist!");
    res.redirect(req.get("Referer") || "/listings");
}));


router.delete("/:id", isLoggedIn, wrapAsync(async (req, res) => {
    const { id } = req.params;

    await User.findByIdAndUpdate(req.user._id, {
        $pull: { wishlist: id }
    });

    req.flash("success", "Removed from your wishlist!");
    res.redirect(req.get("Referer") || "/listings");
}));

module.exports = router;