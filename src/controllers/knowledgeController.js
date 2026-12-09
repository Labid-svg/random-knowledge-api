const facts = require("../data/facts");
const quotes = require("../data/quotes");
const jokes = require("../data/jokes");
const tips = require("../data/tips");

// Helper function to pick a random item from any non-empty array
function getRandomItem(items) {
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}

// Helper function to parse a positive integer ID safely
function parsePositiveId(rawId) {
  if (!/^\d+$/.test(rawId)) {
    return null;
  }
  const parsed = Number.parseInt(rawId, 10);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

// GET /
exports.getApiInfo = (req, res) => {
  res.status(200).json({
    name: "Random Knowledge REST API",
    version: "1.0.0",
    description: "Beginner-friendly REST API serving random facts, quotes, jokes, and programming tips.",
    storageNote: "Data is stored in memory and resets when the server restarts.",
    endpoints: {
      general: ["GET /", "GET /health"],
      facts: [
        "GET /api/facts",
        "GET /api/facts/random",
        "GET /api/facts/:id",
        "POST /api/facts",
        "DELETE /api/facts/:id"
      ],
      quotes: ["GET /api/quotes", "GET /api/quotes/random"],
      jokes: ["GET /api/jokes", "GET /api/jokes/random"],
      tips: ["GET /api/tips", "GET /api/tips/random"]
    }
  });
};

// GET /health
exports.getHealthStatus = (req, res) => {
  res.status(200).json({
    status: "ok",
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString()
  });
};

// GET /api/facts
exports.getAllFacts = (req, res) => {
  res.status(200).json({
    count: facts.length,
    data: facts
  });
};

// GET /api/facts/random
exports.getRandomFact = (req, res) => {
  if (facts.length === 0) {
    return res.status(404).json({
      error: "No facts available",
      message: "The facts list is currently empty."
    });
  }

  return res.status(200).json({
    data: getRandomItem(facts)
  });
};

// GET /api/facts/:id
exports.getFactById = (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({
      error: "Invalid ID",
      message: "Fact ID must be a positive integer."
    });
  }

  const foundFact = facts.find((item) => item.id === id);
  if (!foundFact) {
    return res.status(404).json({
      error: "Fact not found",
      message: `No fact found with ID ${id}.`
    });
  }

  return res.status(200).json({
    data: foundFact
  });
};

// POST /api/facts
exports.createFact = (req, res) => {
  const { fact, category } = req.body || {};

  // Validate required "fact" field
  if (typeof fact !== "string" || fact.trim().length === 0) {
    return res.status(400).json({
      error: "Validation failed",
      message: "The 'fact' field is required and must be a non-empty string."
    });
  }

  // Validate optional "category" field if provided
  if (category !== undefined && (typeof category !== "string" || category.trim().length === 0)) {
    return res.status(400).json({
      error: "Validation failed",
      message: "If provided, 'category' must be a non-empty string."
    });
  }

  // Compute next unique ID even if earlier items were deleted
  const maxId = facts.reduce((max, item) => (item.id > max ? item.id : max), 0);
  const newFact = {
    id: maxId + 1,
    fact: fact.trim(),
    category: category ? category.trim().toLowerCase() : "general"
  };

  facts.push(newFact);

  return res.status(201).json({
    message: "Fact created successfully.",
    data: newFact
  });
};

// DELETE /api/facts/:id
exports.deleteFact = (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({
      error: "Invalid ID",
      message: "Fact ID must be a positive integer."
    });
  }

  const index = facts.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({
      error: "Fact not found",
      message: `No fact found with ID ${id}.`
    });
  }

  const [deletedFact] = facts.splice(index, 1);

  return res.status(200).json({
    message: "Fact deleted successfully.",
    data: deletedFact
  });
};

// GET /api/quotes
exports.getAllQuotes = (req, res) => {
  res.status(200).json({
    count: quotes.length,
    data: quotes
  });
};

// GET /api/quotes/random
exports.getRandomQuote = (req, res) => {
  res.status(200).json({
    data: getRandomItem(quotes)
  });
};

// GET /api/jokes
exports.getAllJokes = (req, res) => {
  res.status(200).json({
    count: jokes.length,
    data: jokes
  });
};

// GET /api/jokes/random
exports.getRandomJoke = (req, res) => {
  res.status(200).json({
    data: getRandomItem(jokes)
  });
};

// GET /api/tips
exports.getAllTips = (req, res) => {
  res.status(200).json({
    count: tips.length,
    data: tips
  });
};

// GET /api/tips/random
exports.getRandomTip = (req, res) => {
  res.status(200).json({
    data: getRandomItem(tips)
  });
};
