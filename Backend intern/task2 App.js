const express = require("express");
const app = express();
const PORT = 3000;

// Middleware: log each request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Parse JSON bodies
app.use(express.json());

// Core Routes
app.get("/home", (req, res) => {
  res.send("Welcome to the Express App!");
});

app.get("/about", (req, res) => {
  res.send("This is a simple Express.js application.");
});

app.get("/contact", (req, res) => {
  res.json({
    email: "contact@growfinix.com",
    phone: "+91-1234567890",
  });
});

// Bonus: Route-specific middleware
app.get("/greet/:name", (req, res, next) => {
  if (!req.params.name) {
    return res.status(400).send("Name is required!");
  }
  next();
}, (req, res) => {
  res.send(`Hello, ${req.params.name}!`);
});

// Error Handling: 404
app.use((req, res) => {
  res.status(404).send("404 Not Found - Invalid Route");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
