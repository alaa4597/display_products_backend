const express = require("express");
const { getAllProducts, createProduct } = require("../controllers/product.controller");
const router = express.Router();

router.post("/",createProduct)
router.get("/",getAllProducts);



module.exports = router;