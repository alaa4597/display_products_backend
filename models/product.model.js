const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
      name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    minlength: [3, 'Product name must be at least 3 characters'],
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    trim: true,
    minlength: [10, 'Description must be at least 10 characters'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
  },
  category: {
    type: String,
    trim: true,
    enum: {
      values: ['Electronics', 'Home', 'Accessories', 'Sports', 'Fashion', 'Books'],
      message: '{VALUE} is not a valid category'
    }
  },
  imageUrl: {
    type: String,
    required: [true, 'Product image URL is required'],
    validate: {
      validator: function(value) {
        return /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)/.test(value);
      },
      message: 'Invalid image URL format'
    }
  },
  inStock: {
    type: Boolean,
    default: true
  },
}, {
  timestamps: true // adds createdAt and updatedAt
});

module.exports = mongoose.model('Product', productSchema);
