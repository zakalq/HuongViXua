const express = require("express");
const c = require("../controllers/hvxController");
const router = express.Router();

router.get("/du-lieu", c.duLieu);
router.get("/me", c.me);
router.get("/track", c.track);
router.get("/my-orders", c.myOrders);
router.post("/register", c.register);
router.post("/login", c.login);
router.post("/logout", c.logout);
router.post("/orders", c.createOrder);
router.post("/reviews", c.createReview);
router.post("/contacts", c.createContact);

module.exports = router;
