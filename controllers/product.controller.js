const product = require("../models/product.model")


const createProduct = async (req, res, next) => {
  try {
    const {name,description,price,category,imageUrl, inStock } = req.body;
    console.log("DATA",req.body);
    
    if (!name || !description || !price || !imageUrl) {
      return res
        .status(400)
        .json({ success: false, message: "Title,description,price and image_url is required" });
    }
    
    const task = await product.create({
      name,
      description,
      price,
      category,
      imageUrl,
      inStock
    });
    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (err) {
    console.log(err);
    next(err);
  }
}


const getAllProducts=async (req, res,next )=> {
  try {
    const products = await product.find();
    res.status(200).json({
        success: true,
        message: "Products retrieved successfully",
        data:products
    });
  } catch (err) {
    console.log(err);
    next(err);
  }

};



module.exports={createProduct,getAllProducts}