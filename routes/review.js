const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");
//Reviews

// Get all reviews for a specific listing
router.get("/", wrapAsync(async (req, res) => {
    const { id } = req.params; // listingId from parent route
    const listing = await Listing.findById(id).populate("reviews");
    if (!listing) {
        throw new ExpressError("Listing not found", 404);
    }
    res.json(listing.reviews);  // Send all reviews as JSON
}));

//Post Review Route
router.post("/", 
  isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

//Delete review Route
router.delete("/:reviewId",
  isReviewAuthor,
  wrapAsync(reviewController.destroyReview));

 module.exports = router;