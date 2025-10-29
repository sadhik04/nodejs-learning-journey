const http = require("http");
const fs = require("fs");

const myServer = http.createServer((req, res) => {
  const log = `${Date.now()}: ${req.url} New Req Received\n`;
  fs.appendFile("log.txt", log, (err, data) => {
    switch (req.url) {
      case "/":
        res.end("Home Page");
        break;
      case "/about":
        res.end("This is about page");
        break;
      default:
        res.end("Page not found - 404");
    }
  });
});

myServer.listen(8080, () => console.log("Server Started..."));
