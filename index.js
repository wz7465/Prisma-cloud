// index.js
const http = require("http");

const PORT = process.env.PORT || process.env.SERVER_PORT || 3000;  // 优先使用环境变量

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello World");
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
