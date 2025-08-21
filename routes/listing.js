const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js"); //cloudinary storage
const upload = multer({ storage });

// Index Route and create
router.route("/")
.get(wrapAsync (listingController.index))
.post(isLoggedIn, 
  
  upload.single('listing[image]'),
  validateListing,
  wrapAsync(listingController.createListing)
);

// New Route
router.get("/new", isLoggedIn, listingController.renderNewForm
);

// routes/listings.js
router.get("/", async (req, res) => {
  const search = req.query.search || "";
  const query = search ? { location: { $regex: search, $options: "i" } } : {};

  const listings = await Listing.find(query);
  res.render("listings/index", { listings, search });
});



// Show Route update and delete
router.route("/:id")
  .get( wrapAsync(listingController.showListing))
  .put(isLoggedIn,
  isOwner,
  upload.single("listing[image]"),
  validateListing, 
  wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isOwner,
  wrapAsync(listingController.destroyListing));

// Create Route
// router.post("/", 
//   validateListing,
//    wrapAsync(listingController.createListing));

// Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, 
  wrapAsync(listingController.renderEditForm));

// Update Route
// router.put("/:id", isLoggedIn,
//   isOwner,
//   validateListing, 
//   wrapAsync(listingController.updateListing));

// // Delete Route
// router.delete("/:id", isLoggedIn, isOwner,
//   wrapAsync(listingController.destroyListing));


module.exports = router;