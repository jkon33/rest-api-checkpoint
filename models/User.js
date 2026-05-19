// models/User.js
// User schema and model for MongoDB

const mongoose = require('mongoose');

// Define User Schema
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters']
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please provide a valid email'
            ]
        },
        age: {
            type: Number,
            min: [0, 'Age cannot be negative'],
            max: [120, 'Age cannot exceed 120']
        },
        city: {
            type: String,
            trim: true,
            default: 'Unknown'
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true // Adds createdAt and updatedAt automatically
    }
);

// Create and export the model
const User = mongoose.model('User', userSchema);
module.exports = User;