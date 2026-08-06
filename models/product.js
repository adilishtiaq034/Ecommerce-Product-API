const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
        name: {
                type: String,
                required: true,
                minlength: 3,
                maxlength: 100
        },
        brand: {
                type: String,
                minlength: 5,
                maxlength: 10,
                required: true,
                enum: ["Apple", "Samsung", "HP", "Sony"],
                unique: true
        },
        price: {
                type: Number,
                required: true,
                min: 0,
                max: 10000

        },
        inStock: {
                type: Boolean,
                default: true
        }
},
  {
        timestamps: true // Automatically adds createdAt and updatedAt fields , written outside the schema definition
  }
)

const Product = mongoose.model('Product', productSchema)

module.exports = Product