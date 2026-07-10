const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.status(200).json({
    message: "My backend server is working!"
  });
});

app.get("/about", (req, res) => {
  res.status(200).json({
    name: "Saanikommu Jagadeshwar Reddy",
    project: "Smallest Backend",
    purpose: "Learning the request and response cycle"
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
