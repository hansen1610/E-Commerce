const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [200, 'Product name cannot exceed 200 characters'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative'],
  },
  stock: {
    type: Number,
    required: [true, 'Stock is required'],
    min: [0, 'Stock cannot be negative'],
    default: 0,
  },
  description: {
    type: String,
    default: '',
    maxlength: [2000, 'Description cannot exceed 2000 characters'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Electronics', 'Accessories', 'Fashion', 'Home', 'Modules', 'Peripherals', 'Other'],
    default: 'Other',
    index: true,
  },
  images: {
    type: [String],
    default: [],
    required: [true, 'At least one product image is required'],
  },
  specifications: {
    type: Map,
    of: String,
    default: {},
  },
  variations: [{
    type: { type: String, required: true }, // e.g., 'Color', 'Size'
    options: [String], // e.g., ['Red', 'Blue']
  }],
  reviews: [{
    user: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    date: { type: Date, default: Date.now },
  }],
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  reservedStock: {
    type: Number,
    default: 0,
    min: 0,
  },
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Seller ID is required'],
    index: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  deletedAt: {
    type: Date,
    default: null,
  },
}, { timestamps: true });

// Pre-save hook to calculate average rating
productSchema.pre('save', function(next) {
  if (this.reviews && this.reviews.length > 0) {
    const sum = this.reviews.reduce((acc, rev) => acc + rev.rating, 0);
    this.averageRating = Number((sum / this.reviews.length).toFixed(1));
  } else {
    this.averageRating = 0;
  }
  next();
});

// Index for efficient product listing and search
productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
