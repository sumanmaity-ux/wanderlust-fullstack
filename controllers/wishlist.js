const User = require("../models/user.js");

module.exports.renderWishlist = async (req, res) => {
    const user = await User.findById(req.user._id)
        .populate("wishlist");

    const wishlist = user.wishlist.filter(listing => listing != null);

    res.render("listings/wishlist.ejs", { wishlist });
};