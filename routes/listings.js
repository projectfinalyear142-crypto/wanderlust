const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
// const { listingSchema} = require("../schema.js");
// const ExpressError = require("../utils/ExpressErrors.js");
const {isLoggedin, isOwner, validateListing} = require("../middleware.js");
const { populate } = require("../models/review.js");
const listingsController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

router
    .route("/")
    .get(wrapAsync(listingsController.index))
    .post(isLoggedin,  
        upload.single('listing[image]'),
        validateListing,
        wrapAsync(listingsController.createListing)
    );
//New route
router.get("/new", isLoggedin, listingsController.renderNewForm);

router
    .route("/:id")
    .get(wrapAsync(listingsController.showListing))
    .put(isLoggedin, isOwner,
        upload.single('listing[image]'),
         validateListing, 
         wrapAsync(listingsController.updateListing))
    .delete(isLoggedin, isOwner, wrapAsync(listingsController.destroyListing));
//Index route
// router.get("/", wrapAsync(listingsController.index));


//show route
// router.get("/:id", wrapAsync(listingsController.showListing));


//Create route
// router.post("/",isLoggedin, validateListing, wrapAsync(listingsController.createListing));

//edit route
router.get("/:id/edit", isLoggedin, isOwner, wrapAsync(listingsController.renderEditForm));

//update route
// router.put("/:id", isLoggedin, isOwner, validateListing, wrapAsync(listingsController.updateListing));

// delete route
// router.delete("/:id", isLoggedin, isOwner, wrapAsync(listingsController.destroyListing));


module.exports = router;