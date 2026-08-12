const path = require("path");
const express = require("express");

const app = express();
const port = process.env.PORT || 3000;
const root = __dirname;

app.use(express.static(root, { extensions: ["html"] }));

app.get("*", (_req, res) => {
  res.sendFile(path.join(root, "index.html"));
});

app.listen(port, () => {
  console.log(`Portfolio running on port ${port}`);
});
