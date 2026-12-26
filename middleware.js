const Listing = require("./models/listing");
const Review = require("./models/review.js");

const { listingSchema} = require("./schema.js");
const ExpressError = require("./utils/ExpressErrors.js");
const {reviewsSchema} = require("./schema.js");

module.exports.isLoggedin = (req, res, next) => {
    // console.log(req.path , req.originalUrl);
 if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be loggedin to create listing!");
        return res.redirect("/login");
    }
    next();
}


module.exports.saveUrl = (req, res, next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner = async(req, res, next) =>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currentUser._id)){
        req.flash("error", "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validateListing = (req, res, next) =>{
    let {error} = listingSchema.validate(req.body);
    if(error){
         let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
        next();
}

module.exports.validateReview = (req, res, next) =>{
    let {error} = reviewsSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
        next();
}


module.exports.isReviewAuthor = async(req, res, next) =>{
    let {id,reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currentUser._id)){
        req.flash("error", "You are not the owner of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}