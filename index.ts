import express from "express";

const app = express();
const port = 3000;

app.get("/ping", (req, res) => {
  res.send("Pong via Express!");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});