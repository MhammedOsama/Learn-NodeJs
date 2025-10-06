const fs = require("fs");
const http = require("http");
const url = require("url");

// const textInput = fs.readFileSync("./txt/input.txt", "utf-8");

// const textOutput = `this is what we need to know about ${textInput}`;
// fs.writeFileSync("./txt/output.txt", textOutput);

// console.log(textOutput);

const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");
const productData = JSON.parse(data);

const server = http.createServer((req, res) => {
  console.log(req.url);
  const pathName = req.url;
  if (pathName === "/" || pathName === "/overview") {
    res.end("This is the OVERVIEW");
  } else if (pathName === "/product") {
    res.end("This is the PRODUCT");
  } else if (pathName === "/api") {
    res.writeHead(200, { "Content-type": "application/json" });
    res.end(data);
  } else {
    res.writeHead(404, {
      "Content-type": "text/html",
      "mt-own": "hello ",
    });
    res.end("<h1>Not found</h1>");
  }
});

server.listen(8000, "127.0.0.1", () => {
  console.log("listening to the requests on port 8000");
});
