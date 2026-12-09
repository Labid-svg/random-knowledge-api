const express = require("express");
const router = express.Router();
const controller = require("../controllers/knowledgeController");

// General endpoints
router.get("/", controller.getApiInfo);
router.get("/health", controller.getHealthStatus);

// Facts endpoints (/random must come before /:id)
router.get("/api/facts", controller.getAllFacts);
router.get("/api/facts/random", controller.getRandomFact);
router.get("/api/facts/:id", controller.getFactById);
router.post("/api/facts", controller.createFact);
router.delete("/api/facts/:id", controller.deleteFact);

// Quotes endpoints
router.get("/api/quotes", controller.getAllQuotes);
router.get("/api/quotes/random", controller.getRandomQuote);

// Jokes endpoints
router.get("/api/jokes", controller.getAllJokes);
router.get("/api/jokes/random", controller.getRandomJoke);

// Programming tips endpoints
router.get("/api/tips", controller.getAllTips);
router.get("/api/tips/random", controller.getRandomTip);

module.exports = router;
