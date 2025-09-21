const http = require("http");
const url = require("url");

const PORT = 3000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true); // parse URL & query params
  const path = parsedUrl.pathname;
  const method = req.method;

  console.log(`${method} ${path}`); // log request to console

  // Set response headers
  res.setHeader("Content-Type", "text/plain");

  // Routing logic
  if (path === "/" && method === "GET") {
    res.writeHead(200);
    res.end("Welcome to the Home Page!");
  } else if (path === "/about" && method === "GET") {
    res.writeHead(200);
    res.end("This is the About Page.");
  } else if (path === "/contact" && method === "GET") {
    res.writeHead(200);
    res.end("Contact us at contact@growfinix.com");
  } else if (path === "/greet" && method === "GET") {
    // Example of query param parsing: /greet?name=Vaibhav
    const name = parsedUrl.query.name || "Guest";
    res.writeHead(200);
    res.end(`Hello, ${name}!`);
  } else {
    res.writeHead(404);
    res.end("404 Not Found");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
