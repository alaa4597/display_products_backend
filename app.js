const express = require("express");
const app = express();
app.use(express.json());

productRoute=require("./routes/product.route")

app.get("/", (req, res) => {
  res.send("Backend API is running");
});

const cors = require("cors");
app.use(
  cors({
    origin: ["http://localhost:4200"],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use("/api/products", productRoute);

module.exports = app;

