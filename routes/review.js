const express = require("express");
const router = express.Router({mergeParams : true});

const wrapAsync = require("../utils/wrapAsync.js");
// const {reviewsSchema} = require("../schema.js");
const ExpressError = require("../utils/ExpressErrors.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedin, isReviewAuthor} = require("../middleware.js");
const reviewControllers = require("../controllers/reviews.js");


router.post("/", isLoggedin, validateReview,wrapAsync(reviewControllers.createReview));

//Delete route review

router.delete("/:reviewId", isLoggedin, isReviewAuthor, wrapAsync(reviewControllers.destroyReview));

module.exports = router;