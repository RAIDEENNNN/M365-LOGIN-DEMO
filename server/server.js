const express = require("express");
const path = require("path");

const app = express();
const publicDirectory = path.join(__dirname, "..", "public");

app.disable("x-powered-by");
app.use(express.static(publicDirectory));
app.get("*splat", (_request, response) => response.sendFile(path.join(publicDirectory, "index.html")));

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`Student survey running at http://localhost:${port}`));
