const express = require("express");
const {verifyToken, requireadminkey} = require("../middleware/verify-token.js");
const Restaurant = require("../models/Restaurant.js");
const router = express.Router();

console.log('verifyToken type:', typeof verifyToken);         
console.log('requireadminkey type:', typeof requireadminkey);

router.post("/", verifyToken, requireadminkey, async (req, res) => {
  try {
    req.body.reviewer = req.user._id;
    const restaurant = await Restaurant.create(req.body);
    restaurant._doc.reviewer = req.user;
    res.status(201).json(restaurant);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.get("/", verifyToken, async (req, res) => {
  try {
    const restaurants = await Restaurant.find({})
      .populate({
        path:"reviews.reviewer",
        select: "username"

      })
      .sort({ createdAt: "desc" });
    res.status(200).json(restaurants);
  } catch (error) {
    res.status(500).json(error);
  }
});
router.get("/:restaurantId", verifyToken, async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId).populate({
      path: "reviews.reviewer",
      select: "username name"
    });
    res.status(200).json(restaurant);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});


router.put("/:restaurantId", verifyToken, requireadminkey, async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) return res.status(404).send("Restaurant not found");

    const updatedRestaurant = await Restaurant.findByIdAndUpdate(
      req.params.restaurantId,
      req.body,
      { new: true } 
    );

    updatedRestaurant._doc.author = req.user; 
    res.status(200).json(updatedRestaurant);
  } catch (error) {
    res.status(500).json(error);
  }
});


router.delete("/:restaurantId", verifyToken,requireadminkey, async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);

    if (!restaurant) {
      return res.status(403).send("You're not allowed to do that!");
    }

    const deletedRestaurant = await Restaurant.findByIdAndDelete(
      req.params.restaurantId,
      req.body,
      { new: true }
    );
    res.status(200).json(deletedRestaurant);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.post("/:restaurantId/reviews", verifyToken, async (req, res) => {
  try {
    req.body.reviewer = req.user._id;
    console.log("REVIEWER IS: ", req.body.reviewer);
    req.body.user = req.user.username;
    console.log("USER IS:", req.body.user)
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    restaurant.reviews.push({
      rating: +req.body.rating,
      text: (req.body.text || "").toString().trim(),
      reviewer: req.body.reviewer,
    })
    await restaurant.save();
    await restaurant.populate({
      path: "reviews.reviewer",
      select: "username name"
    });

    const newReview = restaurant.reviews[restaurant.reviews.length - 1];

    res.status(201).json(newReview);
  } catch (error) {
    res.status(500).json(error);
  }
});



router.put("/:restaurantId/reviews/:reviewId", verifyToken, async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });

    const review = restaurant.reviews.id(req.params.reviewId); // ← use reviews.id()
    if (!review) return res.status(404).json({ message: "Review not found" });

    if (review.reviewer.toString() !== req.user._id) {
      return res
        .status(403)
        .json({ message: "You are not authorized to edit this review" });
    }

    review.text = req.body.text ?? review.text;
    if (req.body.rating !== undefined) review.rating = Number(req.body.rating);

    await restaurant.save(); 

    await restaurant.populate({ path: "reviews.reviewer", select: "username" });

    res.status(200).json(review); 
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});


router.delete("/:restaurantId/reviews/:reviewId", verifyToken, async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });

    const review = restaurant.reviews.id(req.params.reviewId);
    if (!review) return res.status(404).json({ message: "Review not found" });

    if (review.reviewer.toString() !== req.user._id) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this review" });
    }

    review.deleteOne(); // ← remove the subdoc
    await restaurant.save();

    res.status(200).json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

module.exports = router;