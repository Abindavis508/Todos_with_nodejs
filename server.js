const http = require("http");
const fs = require("fs");
const path = require("path");

let todos = [];

const server = http.createServer((req, res) => {
  const method = req.method;
  const url = req.url;

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (url === "/todos" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(todos));
  }

  if (url === "/todos" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const todo = JSON.parse(body);
        todos.push(todo);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Todo added" }));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid data" }));
      }
    });
    return;
  }

  if (url.startsWith("/todos/") && method === "DELETE") {
    const index = parseInt(url.split("/")[2]);
    if (!isNaN(index) && todos[index]) {
      todos.splice(index, 1);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Todo deleted" }));
    } else {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Invalid index" }));
    }
    return;
  }

  if (url.startsWith("/todos/") && method === "PUT") {
    const index = parseInt(url.split("/")[2]);
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const updatedTodo = JSON.parse(body);
        if (!isNaN(index) && todos[index]) {
          todos[index] = updatedTodo;
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: "Todo updated" }));
        } else {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: "Invalid index" }));
        }
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid data" }));
      }
    });
    return;
  }

  
  let filePath = path.join(__dirname, "..", "clientside", url === "/" ? "pages/home.html" : url);
  const extname = path.extname(filePath);

  const contentTypes = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
  };
  const contentType = contentTypes[extname] || "application/octet-stream";

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not Found");
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    }
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
