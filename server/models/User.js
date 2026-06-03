const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
    {
        Name: { type: String, required: true },
        email: { type: String, required: true, unique: true, index: true },

        password: { type: String, required: true },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user',
        },
        address: {
            city: String,
            district: String,
            pincode: String
        },
        createdAt:Date
    },
    { timestamps: true }
)
module.exports = mongoose.model("User", UserSchema)