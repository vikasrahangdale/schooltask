// middleware/errorHandler.js

const notFound = (req, res) => {
  res.status(404).json({ error: "Route not found" });
};

const errorHandler = (err, req, res, next) => {
  console.error(err.stack); // Log error for debugging

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({ error: messages.join(", ") });
  }

  // Handle Mongoose bad ObjectId
  if (err.name === "CastError" && err.kind === "ObjectId") {
    return res.status(400).json({ error: "Invalid ID format" });
  }

  // Handle duplicate key errors
  if (err.code && err.code === 11000) {
    return res.status(400).json({ error: "Duplicate field value entered" });
  }

  res.status(500).json({ error: err.message || "Server Error" });
};

module.exports = { notFound, errorHandler };
